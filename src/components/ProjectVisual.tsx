'use client';

import React from 'react';
import { ProjectItem } from '@/data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export default function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  return (
    <div className={`w-full h-full bg-[#ECEAE3] overflow-hidden ${className}`}>
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
