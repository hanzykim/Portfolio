import { useEffect, useMemo, useState } from 'react';
import { connections, nodeMap } from '../data/portfolio';
import { bottomAnchor, connectorPath, topAnchor } from '../utils/geometry';

interface ConnectorGraphProps {
  animate: boolean;
}

export function ConnectorGraph({ animate }: ConnectorGraphProps) {
  const [ready, setReady] = useState(!animate);

  const paths = useMemo(() => {
    return connections
      .map((edge) => {
        const fromNode = nodeMap.get(edge.from);
        const toNode = nodeMap.get(edge.to);
        if (!fromNode || !toNode) return null;
        const d = connectorPath(bottomAnchor(fromNode), topAnchor(toNode));
        return { id: `${edge.from}-${edge.to}`, d };
      })
      .filter((p): p is { id: string; d: string } => p !== null);
  }, []);

  useEffect(() => {
    if (!animate) return;
    const t = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(t);
  }, [animate]);

  return (
    <svg className="connector-graph" aria-hidden>
      {paths.map((path, index) => (
        <path
          key={path.id}
          className={`connector-graph__path${ready ? ' connector-graph__path--drawn' : ''}`}
          d={path.d}
          fill="none"
          style={{ transitionDelay: `${index * 0.06}s` }}
        />
      ))}
    </svg>
  );
}
