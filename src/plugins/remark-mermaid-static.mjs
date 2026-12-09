/**
 * Replace ```mermaid fences with a static SVG rendered at build time.
 *
 * The diagram is already drawn (scripts/render-diagrams.mjs) and cached under public/diagrams,
 * keyed by a hash of its source, so the same source always yields the same file name and an
 * unchanged diagram is never redrawn. Two files exist per diagram — light and dark — because a
 * diagram baked with light-theme colours is unreadable on the dark surface, and the theme is a
 * reader's choice, not a build-time guess.
 *
 * The exact source stays in the page inside a disclosure: the HTML is a rendering of the diagram,
 * never the only copy of it, and a reader who needs the structure rather than the picture can read
 * it. The Markdown download keeps the fence untouched.
 */
import { diagramHash, diagramDescription } from '../lib/diagram.mjs';

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function collectText(node) {
  if (!node) return '';
  if (typeof node.value === 'string') return node.value;
  if (!Array.isArray(node.children)) return '';
  return node.children.map(collectText).join('');
}

export default function remarkMermaidStatic(options = {}) {
  const base = (options.base || '/').replace(/\/+$/, '');

  return (tree) => {
    const walk = (node) => {
      // Stable identifiers on headings (P01–P10, A01–A10). Done at the Markdown stage because
      // Starlight replaces the rehype pipeline for its documents, so a rehype pass would miss them.
      if (node.type === 'heading' && node.depth >= 2 && node.depth <= 4) {
        // Starlight's own plugins may already have wrapped the text in a link node, so the text is
        // collected recursively rather than from direct children.
        const text = collectText(node);
        const match = text.match(/^(P\d{2}|A\d{2})\b/);
        if (match) {
          node.children.unshift({
            type: 'html',
            value: `<span id="${match[1]}" class="anchor-target"></span>`,
          });
        }
      }
      if (!Array.isArray(node.children)) return;
      const next = [];
      for (const child of node.children) {
        if (child.type === 'code' && child.lang === 'mermaid') {
          const hash = diagramHash(child.value);
          const description = diagramDescription(child.value);
          next.push({
            type: 'html',
            value: [
              '<figure class="figure diagram">',
              `  <img class="figure-image figure-light" src="${base}/diagrams/${hash}.svg" alt="${escapeHtml(description)}" loading="lazy" decoding="async">`,
              `  <img class="figure-image figure-dark" src="${base}/diagrams/${hash}-dark.svg" alt="" loading="lazy" decoding="async">`,
              '  <details class="diagram-source">',
              '    <summary>Diagram source</summary>',
              `    <pre><code>${escapeHtml(child.value.trim())}</code></pre>`,
              '  </details>',
              '</figure>',
            ].join('\n'),
          });
          continue;
        }
        walk(child);
        next.push(child);
      }
      node.children = next;
    };
    walk(tree);
  };
}
