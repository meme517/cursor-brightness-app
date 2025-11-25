const ProjectCard = ({ project, visits, onVisit }) => (
  <div className="bg-white bg-opacity-10 dark:bg-slate-800/80 rounded-2xl overflow-hidden hover:bg-opacity-20 dark:hover:bg-slate-700 transition-all duration-300 shadow-lg hover:shadow-2xl flex flex-col">
    <div className="relative">
      <img src={project.screenshot} alt={`${project.name} preview`} className="w-full h-48 object-cover" />
      <div className="absolute top-4 left-4 bg-white/80 text-gray-900 text-xs font-semibold px-3 py-1 rounded-full">
        {project.role}
      </div>
    </div>
    <div className="p-6 flex-1 flex flex-col">
      <h3 className="text-2xl font-semibold mb-2">{project.name}</h3>
      <p className="text-lg mb-1">
        <strong>Role:</strong> {project.role}
      </p>
      <p className="text-lg mb-4">
        <strong>Duration:</strong> {project.duration}
      </p>
      <p className="text-sm text-white/80 dark:text-slate-200 flex-1">{project.description}</p>
      <div className="text-xs uppercase tracking-[0.3em] text-white/60 dark:text-slate-400">
        {visits} visits this session
      </div>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onVisit?.(project.name)}
        className="mt-6 inline-flex items-center justify-center bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500 transition-colors font-semibold focus:ring-4 focus:ring-yellow-200"
      >
        View Details
      </a>
    </div>
  </div>
);

export default ProjectCard;

