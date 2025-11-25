import { useState } from 'react';
import ProjectCard from './ProjectCard';

const ProjectsSection = ({ projects }) => {
  const [visitCounts, setVisitCounts] = useState(
    projects.reduce((acc, project) => ({ ...acc, [project.name]: 0 }), {})
  );

  const handleVisit = (name) => {
    setVisitCounts((prev) => ({
      ...prev,
      [name]: (prev[name] || 0) + 1,
    }));
  };

  return (
    <section id="projects" className="py-20 px-10">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.name}
              project={project}
              visits={visitCounts[project.name] || 0}
              onVisit={handleVisit}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

