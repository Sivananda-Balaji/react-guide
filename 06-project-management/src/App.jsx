import { useState } from "react";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import ProjectSidebar from "./components/ProjectSidebar";
import SelectedProject from "./components/SelectedProject";

function App() {
  const [projectObj, setProjectObj] = useState({
    selectedProjectId: undefined,
    projects: [],
    tasks: [],
  });
  const handleAddProject = () => {
    setProjectObj((prev) => {
      return {
        ...prev,
        selectedProjectId: null,
      };
    });
  };
  const handleSaveProject = (projectData) => {
    const projectId = crypto.randomUUID();
    const newProject = {
      ...projectData,
      id: projectId,
    };
    setProjectObj((prev) => {
      return {
        ...prev,
        selectedProjectId: undefined,
        projects: [...prev.projects, newProject],
      };
    });
  };
  const handleCancelProject = () => {
    setProjectObj((prev) => {
      return {
        ...prev,
        selectedProjectId: undefined,
      };
    });
  };
  const handleSelectProject = (id) => {
    setProjectObj((prev) => {
      return {
        ...prev,
        selectedProjectId: id,
      };
    });
  };
  const userSelectedProject = projectObj.projects.find(
    (project) => project.id === projectObj.selectedProjectId,
  );
  const handleDeleteProject = () => {
    setProjectObj((prev) => {
      return {
        ...prev,
        selectedProjectId: undefined,
        projects: prev.projects.filter(
          (project) => project.id !== prev.selectedProjectId,
        ),
      };
    });
  };
  const handleAddTask = (taskName) => {
    setProjectObj((prev) => {
      const newTask = {
        name: taskName,
        id: crypto.randomUUID(),
        projectId: prev.selectedProjectId,
      };
      return {
        ...prev,
        tasks: [...prev.tasks, newTask],
      };
    });
  };

  const handleDeleteTask = (taskId) => {
    setProjectObj((prev) => {
      return {
        ...prev,
        tasks: prev.tasks.filter((task) => task.id !== taskId),
      };
    });
  };

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectSidebar
        onAddProject={handleAddProject}
        projects={projectObj.projects}
        onSelectProject={handleSelectProject}
        selectedProjectId={projectObj.selectedProjectId}
      />
      {projectObj?.selectedProjectId === undefined ? (
        <NoProjectSelected onAddProject={handleAddProject} />
      ) : projectObj?.selectedProjectId === null ? (
        <NewProject
          onSaveProject={handleSaveProject}
          onCancelProject={handleCancelProject}
        />
      ) : (
        <SelectedProject
          project={userSelectedProject}
          onDelete={handleDeleteProject}
          onAddTask={handleAddTask}
          tasks={projectObj.tasks}
          onDeleteTask={handleDeleteTask}
        />
      )}
    </main>
  );
}

export default App;
