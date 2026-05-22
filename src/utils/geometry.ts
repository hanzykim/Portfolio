import type { Anchor, PortfolioNode } from '../types';

export function bottomAnchor(node: PortfolioNode): Anchor {
  return {
    x: node.x + node.width / 2,
    y: node.y + node.height,
  };
}

export function topAnchor(node: PortfolioNode): Anchor {
  return {
    x: node.x + node.width / 2,
    y: node.y,
  };
}

/** Smooth vertical mind-map connector between two card anchors. */
export function connectorPath(from: Anchor, to: Anchor): string {
  const midY = (from.y + to.y) / 2;
  return `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`;
}
