/**
 * Publication rehype plugin.
 *
 * Two jobs, both at build time so the shipped HTML needs no script:
 *
 *  1. Prefix internal links and asset paths with the deployment base, so a GitHub project
 *     subpath (/ActivePEC/) works with the same sources as the domain root.
 *  2. Turn a paragraph that contains only an image into a <figure> with a <figcaption> carrying
 *     the supplied description, and — where the package supplies a dark variant — a second image
 *     that the stylesheet swaps in on the dark theme.
 *
 * The caption is the accessible description: the image itself gets an empty alt so that a screen
 * reader hears the description once, as the figure's caption, rather than twice.
 */
import { existsSync } from 'node:fs';
import path from 'node:path';

const ASSET_DIR = path.join(process.cwd(), 'public');

function textOf(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  if (!Array.isArray(node.children)) return '';
  return node.children.map(textOf).join('');
}

export default function rehypePublish(options = {}) {
  const base = (options.base || '/').replace(/\/+$/, '');

  const withBase = (url) => {
    if (!url || !url.startsWith('/')) return url;
    if (!base) return url;
    if (url.startsWith(base + '/')) return url;
    return base + url;
  };

  const imageExists = (src) => {
    const clean = src.split('?')[0].replace(new RegExp('^' + (base || '') + '/'), '/');
    return existsSync(path.join(ASSET_DIR, clean));
  };

  return (tree) => {
    const walk = (node, parent) => {
      if (!node || !Array.isArray(node.children)) return;
      node.children.forEach((child, index) => {
        if (child.type === 'element' && child.tagName === 'a' && child.properties && child.properties.href) {
          child.properties.href = withBase(String(child.properties.href));
        }
        // A code block that scrolls must be reachable by keyboard.
        if (child.type === 'element' && child.tagName === 'pre') {
          child.properties = child.properties || {};
          if (child.properties.tabIndex === undefined) child.properties.tabIndex = 0;
        }
        if (child.type === 'element' && child.tagName === 'img' && child.properties && child.properties.src) {
          child.properties.src = withBase(String(child.properties.src));
        }

        // A table wider than its column scrolls. A scrolling box that cannot be reached by keyboard
        // fails WCAG 2.1.1 (and axe's scrollable-region-focusable), so the table is wrapped in a
        // focusable container rather than scrolled directly.
        if (child.type === 'element' && child.tagName === 'table') {
          node.children[index] = {
            type: 'element',
            tagName: 'div',
            properties: { class: ['table-scroll'], tabIndex: 0 },
            children: [child],
          };
          // Keep walking the table itself — its rows carry the A01–A10 anchors — but not the
          // wrapper, which would wrap the same table again.
          walk(child, node);
          return;
        }

        // Identifier anchors (P01–P10) are inserted at the Markdown stage, in remark-mermaid-static.
        // Research questions live in a table, not in headings, so their A01–A10 anchors are set on
        // the row. Only an exact identifier counts: a cell that merely starts with P01 (a
        // cross-reference inside another table) must not claim the anchor.
        if (child.type === 'element' && child.tagName === 'tr') {
          const first = child.children.find((cell) => cell.type === 'element');
          if (first) {
            const match = textOf(first).trim().match(/^(A\d{2})$/);
            if (match) child.properties.id = match[1];
          }
        }

        // A paragraph whose only content is an image becomes a figure.
        if (child.type === 'element' && child.tagName === 'p') {
          const meaningful = child.children.filter(
            (inner) => inner.type !== 'text' || inner.value.trim() !== ''
          );
          if (meaningful.length === 1 && meaningful[0].tagName === 'img') {
            const img = meaningful[0];
            const description = img.properties.alt || '';
            const src = String(img.properties.src || '');
            // A figure may come as one image or as a light/dark pair. The pair is only ever
            // assumed when the twin actually exists — a single PNG used before this rule was
            // given the light class and vanished on a dark page, which is how the first
            // hand-drawn diagram disappeared.
            const isDark = /-dark\.[a-z0-9]+$/i.test(src);
            const darkSrc = src.replace(/(\.[a-z0-9]+)$/i, '-dark$1');
            const hasDark = !isDark && imageExists(darkSrc);

            // The image inside this paragraph was never visited as an element, so it has not
            // been given the deployment base yet.
            img.properties.src = withBase(src);
            img.properties.alt = '';
            img.properties.loading = 'lazy';
            img.properties.decoding = 'async';
            img.properties.class = isDark
              ? ['figure-image', 'figure-dark']
              : (hasDark ? ['figure-image', 'figure-light'] : ['figure-image']);

            const images = [img];
            if (hasDark) {
              images.push({
                type: 'element',
                tagName: 'img',
                properties: {
                  src: withBase(darkSrc),
                  alt: '',
                  loading: 'lazy',
                  decoding: 'async',
                  class: ['figure-image', 'figure-dark'],
                },
                children: [],
              });
            }

            node.children[index] = {
              type: 'element',
              tagName: 'figure',
              properties: { class: ['figure'] },
              children: [
                ...images,
                {
                  type: 'element',
                  tagName: 'figcaption',
                  properties: {},
                  children: [{ type: 'text', value: description }],
                },
              ],
            };
            return;
          }
        }
        walk(child, node);
      });
    };
    walk(tree, null);
  };
}


/**
 * Cut an article into chapters, from its own headings.
 *
 * A page opts in with `experience: chapters` in its frontmatter. Everything before the first H2
 * becomes the lede; each H2 and what follows it becomes a section with a numbered label. The
 * transform is structural only — no sentence is added, removed or reordered — so the Markdown
 * source stays the single authority and a heading added there appears as a chapter here.
 */
export function rehypeChapters() {
  return (tree, file) => {
    const frontmatter = file?.data?.astro?.frontmatter || {};
    if (frontmatter.experience !== 'chapters') return;

    const label = frontmatter.chapterLabel || 'Chapter';
    const children = tree.children || [];
    const firstHeading = children.findIndex(
      (node) => node.type === 'element' && node.tagName === 'h2'
    );
    if (firstHeading === -1) {
      // No headings at all: the whole article is the opening block.
      tree.children = [{
        type: 'element',
        tagName: 'div',
        properties: { class: ['xp-lede'] },
        children,
      }];
      return;
    }

    const lede = children.slice(0, firstHeading);
    const rest = children.slice(firstHeading);
    const groups = [];
    let current = null;
    for (const node of rest) {
      if (node.type === 'element' && node.tagName === 'h2') {
        if (current) groups.push(current);
        current = { heading: node, body: [] };
      } else if (current) {
        current.body.push(node);
      }
    }
    if (current) groups.push(current);

    const output = [];
    if (lede.some((node) => node.type !== 'text' || String(node.value || '').trim())) {
      output.push({
        type: 'element',
        tagName: 'div',
        properties: { class: ['xp-lede'] },
        children: lede,
      });
    }
    output.push({ type: 'comment', value: 'xp-lab' });
    groups.forEach((group, index) => {
      output.push({
        type: 'element',
        tagName: 'section',
        properties: { class: ['xp-chapter'], id: `chapter-${index + 1}` },
        children: [
          {
            type: 'element',
            tagName: 'p',
            properties: { class: ['xp-chapter-num'] },
            children: [{ type: 'text', value: `${String(index + 1).padStart(2, '0')} / ${label}` }],
          },
          {
            type: 'element',
            tagName: 'div',
            properties: { class: ['xp-chapter-body'] },
            children: [group.heading, ...group.body],
          },
        ],
      });
    });
    tree.children = output;
  };
}
