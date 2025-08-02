import React from "react";
import "./TaskItem.css";

export default function TaskItem({ task, handleToggle, handleDelete }) {
  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => handleToggle(task.id)}
        className="custom-checkbox"
      />

      <span className={`task-text ${task.completed ? "completed" : ""}`}>
        {task.text}
      </span>
      <button onClick={() => handleDelete(task.id)} className="task-delete">
        <img src="/image.png" alt="Delete" className="delete-icon" />
      </button>
    </li>
  );
}
