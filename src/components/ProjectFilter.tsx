import React, { useState } from 'react';
import { Project } from '../types';
import './ProjectFilter.css';

interface ProjectFilterProps {
  projects: Project[];
  technologies: string[];
  onFilterChange: (filteredProjects: Project[]) => void;
}

const ProjectFilter: React.FC<ProjectFilterProps> = ({
  projects,
  technologies,
  onFilterChange
}) => {
  const [activeFilter, setActiveFilter] = useState('Todos');

  const handleFilterClick = (technology: string) => {
    setActiveFilter(technology);
    
    let filteredProjects: Project[];
    
    if (technology === 'Todos') {
      filteredProjects = projects;
    } else {
      filteredProjects = projects.filter(project => 
        project.technologies.some(tech => 
          tech.toLowerCase().includes(technology.toLowerCase())
        )
      );
    }
    
    onFilterChange(filteredProjects);
  };

  return (
    <div className="project-filter">
      <h2>Projetos Concluídos</h2>
      
      <div className="filter-buttons">
        {technologies.map((tech) => (
          <button
            key={tech}
            className={`filter-btn ${activeFilter === tech ? 'active' : ''}`}
            onClick={() => handleFilterClick(tech)}
          >
            {tech}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProjectFilter; 