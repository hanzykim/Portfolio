import type { BioNodeData } from '../types';
import { AnchorNode } from './AnchorNode';

interface BioCardProps {
  data: BioNodeData;
  showTopAnchor?: boolean;
  showBottomAnchor?: boolean;
}

export function BioCard({ data, showTopAnchor = false, showBottomAnchor = true }: BioCardProps) {
  return (
    <article className="card bio-card">
      {showTopAnchor && <AnchorNode position="top" />}
      <div className="card__inner">
        {data.showCurrent && (
          <div className="bio-card__status">
            <span className="bio-card__dot" />
            <span className="bio-card__label">{data.label}</span>
          </div>
        )}
        <div className="bio-card__content">
          <h2 className="bio-card__title">
            <span>{data.titleLine1}</span>
            <span className="bio-card__company">{data.titleLine2}</span>
          </h2>
          <p className="bio-card__body">{data.body}</p>
        </div>
        {data.article && (
          <a className="bio-card__article" href="#" onClick={(e) => e.preventDefault()}>
            {data.article.imageUrl && (
              <img className="bio-card__article-img" src={data.article.imageUrl} alt="" />
            )}
            <span className="bio-card__article-title">{data.article.title}</span>
            <span className="bio-card__article-arrow" aria-hidden>
              ↗
            </span>
          </a>
        )}
      </div>
      {showBottomAnchor && <AnchorNode position="bottom" />}
    </article>
  );
}
