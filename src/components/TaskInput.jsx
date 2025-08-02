import React from "react";
import "./TaskInput.css";

export default function TaskInput({ newTask, setNewTask, handleAddTask, error }) {
  return (
    <>
      <form onSubmit={handleAddTask} className="task-form">
        <input
          type="text"
          placeholder="Create new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="task-input"
        />
        <button type="submit" style={{ display: "none" }}>Add</button>
      </form>
      {error && <p className="task-error">{error}</p>}
    </>
  );
}
