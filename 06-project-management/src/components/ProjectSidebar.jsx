import Button from "./Button";

const ProjectSidebar = ({
  onAddProject,
  projects,
  selectedProjectId,
  onSelectProject,
}) => {
  return (
    <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
      <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-300">
        Your Project
      </h2>
      <div>
        <Button onClick={onAddProject}>+ Add project</Button>
      </div>
      <ul className="mt-8">
        {projects.map((project) => {
          let baseClass =
            "w-full text-left px-2 py-1 rounded-sm my-1 hover:text-stone-200 hover:bg-stone-800";
          if (selectedProjectId === project.id) {
            baseClass += "text-stone-200 bg-stone-800";
          } else {
            baseClass += "text-stone-400";
          }
          return (
            <li key={project.id}>
              <button
                className={baseClass}
                onClick={() => onSelectProject(project.id)}
              >
                {project.title}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
};

export default ProjectSidebar;
