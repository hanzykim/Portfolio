import type { PortfolioNode as Node } from '../types';
import { BioCard } from './BioCard';
import { InfoFooter } from './InfoFooter';
import { ProjectCard } from './ProjectCard';

interface PortfolioNodeProps {
  node: Node;
}

export function PortfolioNodeView({ node }: PortfolioNodeProps) {
  const { content } = node;

  if (content.kind === 'bio') {
    return (
      <BioCard
        data={content}
        showTopAnchor={node.id !== 'bio-mrm'}
        showBottomAnchor
      />
    );
  }

  if (content.kind === 'project') {
    return <ProjectCard data={content} />;
  }

  return <InfoFooter data={content} />;
}
