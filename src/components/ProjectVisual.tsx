import Image from 'next/image';
import { ProjectItem } from '@/data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export default function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  return (
    <div className={`relative w-full h-full bg-[#ECEAE3] overflow-hidden ${className}`}>
      <Image fill sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw"
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
