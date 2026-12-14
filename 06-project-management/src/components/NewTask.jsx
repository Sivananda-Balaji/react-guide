import { useState } from "react";

const NewTask = ({ onAddTask }) => {
  const [taskName, setTaskName] = useState("");
  const handleAddTaskClick = () => {
    if (taskName.trim() === "") {
      return;
    }
    onAddTask(taskName);
    setTaskName("");
  };
  return (
    <div className="flex items-center gap-4">
      <input
        type="text"
        className="w-64 px-2 py-1 rounded-sm bg-stone-200"
        onChange={(e) => setTaskName(e.target.value)}
        value={taskName}
      />
      <button
        className="text-stone-700 hover:text-stone-950"
        onClick={handleAddTaskClick}
      >
        Add Task
      </button>
    </div>
  );
};

export default NewTask;
