import { useMemo, useState } from 'react';
import { ConnectorGraph } from './components/ConnectorGraph';
import { PortfolioNodeView } from './components/PortfolioNode';
import { ViewToggle, type ViewMode } from './components/ViewToggle';
import { nodes } from './data/portfolio';
import { CANVAS_HEIGHT, CANVAS_WIDTH } from './types';

export default function App() {
  const [view, setView] = useState<ViewMode>('2D View');

  const sortedMobile = useMemo(
    () => [...nodes].sort((a, b) => a.mobileOrder - b.mobileOrder),
    [],
  );

  return (
    <div className="app">
      <header className="app__header">
        <p className="app__credit">Made via Cursor/Claude Code</p>
        <ViewToggle active={view} onChange={setView} />
      </header>

      <main className="app__main">
        <div
          className="canvas-outer"
          style={
            {
              '--canvas-width': CANVAS_WIDTH,
              '--canvas-height': CANVAS_HEIGHT,
            } as React.CSSProperties
          }
        >
          <div className="canvas">
            <ConnectorGraph animate={view === '2D View'} />
            {nodes.map((node) => (
              <div
                key={node.id}
                className="canvas__node"
                style={{
                  left: node.x,
                  top: node.y,
                  width: node.width,
                  height: node.height,
                }}
              >
                <PortfolioNodeView node={node} />
              </div>
            ))}
          </div>
        </div>

        <div className="mobile-stack" aria-label="Portfolio projects">
          {sortedMobile.map((node) => (
            <div key={node.id} className="mobile-stack__item">
              <PortfolioNodeView node={node} />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
