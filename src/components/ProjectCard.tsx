import type { ProjectNodeData } from '../types';
import { AnchorNode } from './AnchorNode';

interface ProjectCardProps {
  data: ProjectNodeData;
}

export function ProjectCard({ data }: ProjectCardProps) {
  const variant = data.previewVariant ?? 'wide';

  return (
    <article className="card project-card">
      <AnchorNode position="top" />
      <div className="card__inner project-card__inner">
        <span className="project-card__code">{data.code}</span>
        <div className={`project-card__preview project-card__preview--${variant}`}>
          {data.imageUrl ? (
            <img className="project-card__image" src={data.imageUrl} alt="" />
          ) : (
            <PreviewPlaceholder variant={variant} code={data.code} />
          )}
        </div>
        <div className="project-card__meta">
          <h3 className="project-card__title">{data.title}</h3>
          <p className="project-card__subtitle">{data.subtitle}</p>
        </div>
        {data.showCta && (
          <button type="button" className="project-card__cta">
            View Project
          </button>
        )}
      </div>
      <AnchorNode position="bottom" />
    </article>
  );
}

function PreviewPlaceholder({
  variant,
  code,
}: {
  variant: 'mobile' | 'desktop' | 'wide';
  code: string;
}) {
  const label =
    code.startsWith('FS')
      ? 'Four Seasons Yachts'
      : code.startsWith('GS')
        ? 'GoStudent'
        : code.startsWith('SAM')
          ? 'Samsung'
          : code.startsWith('MN')
            ? 'Moncler'
            : code.startsWith('CL')
              ? 'Celltrion'
              : code.startsWith('PZ')
                ? 'Paze'
                : 'Preview';

  return (
    <div className={`preview-placeholder preview-placeholder--${variant}`}>
      <span className="preview-placeholder__label">{label}</span>
    </div>
  );
}
