export function AnchorNode({ position }: { position: 'top' | 'bottom' }) {
  return <span className={`anchor-node anchor-node--${position}`} aria-hidden />;
}
