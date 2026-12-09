/** Shared between the diagram renderer and the Markdown plugin: one hash, one alt-text rule. */
import { createHash } from 'node:crypto';

export function diagramHash(source) {
  return createHash('sha256').update(source.trim()).digest('hex').slice(0, 16);
}

/**
 * A description derived from the diagram's own labels, in reading order, joined by arrows.
 * Mermaid sources in this package carry no written alt text; this is the closest honest
 * substitute, and the exact source is shown beside every rendered diagram.
 */
export function diagramDescription(source) {
  const labels = [];
  const pattern = /\[([^\]]+)\]|\(([^)]+)\)|\{([^}]+)\}/g;
  let match;
  while ((match = pattern.exec(source)) !== null) {
    const label = (match[1] || match[2] || match[3] || '').replace(/["']/g, '').trim();
    if (label && !labels.includes(label)) labels.push(label);
  }
  if (!labels.length) return 'Diagram';
  const text = labels.join(' → ');
  return text.length > 220 ? text.slice(0, 217) + '…' : text;
}

export const DIAGRAM_DIR = 'diagrams';
