const views = ['2D View', '3D View', '4D View'] as const;

export type ViewMode = (typeof views)[number];

interface ViewToggleProps {
  active: ViewMode;
  onChange: (view: ViewMode) => void;
}

export function ViewToggle({ active, onChange }: ViewToggleProps) {
  return (
    <nav className="view-toggle" aria-label="View mode">
      {views.map((view) => (
        <button
          key={view}
          type="button"
          className={`view-toggle__item${active === view ? ' view-toggle__item--active' : ''}`}
          onClick={() => onChange(view)}
        >
          {view}
        </button>
      ))}
    </nav>
  );
}
