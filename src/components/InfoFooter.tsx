import type { InfoNodeData } from '../types';
import { AnchorNode } from './AnchorNode';

interface InfoFooterProps {
  data: InfoNodeData;
}

export function InfoFooter({ data }: InfoFooterProps) {
  return (
    <article className="card info-card">
      <AnchorNode position="top" />
      <div className="card__inner info-card__inner">
        <div className="info-card__status">
          <span className="bio-card__dot" />
          <span className="bio-card__label">Info</span>
        </div>
        <div className="info-card__grid">
          <section className="info-card__bio">
            <h2 className="info-card__heading">Bio</h2>
            {data.bio.split('\n\n').map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="info-card__text">
                {paragraph}
              </p>
            ))}
          </section>
          <div className="info-card__aside">
            <section className="info-card__section">
              <h2 className="info-card__heading">Experience</h2>
              <ul className="info-card__list">
                {data.experience.map((item) => (
                  <li key={`${item.company}-${item.period}`} className="info-card__row">
                    <div className="info-card__row-main">
                      <span className="info-card__company">{item.company}</span>
                      <span className="info-card__role">{item.role}</span>
                    </div>
                    <span className="info-card__period">{item.period}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="info-card__section">
              <h2 className="info-card__heading">Education</h2>
              <ul className="info-card__list">
                {data.education.map((item) => (
                  <li key={item.school} className="info-card__row">
                    <div className="info-card__row-main">
                      <span className="info-card__company">{item.school}</span>
                      <span className="info-card__role">{item.degree}</span>
                    </div>
                    <span className="info-card__period">{item.year}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
