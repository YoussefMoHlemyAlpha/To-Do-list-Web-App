import React, { useState } from "react";
import TaskInput from "./TaskInput";
import TaskItem from "./TaskItem";
import "./TodoApp.css";

export default function TodoApp() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Make a logo bigger", completed: false },
    { id: 2, text: "Launch the Beta version", completed: true },
    { id: 3, text: "Fix the car", completed: false },
    { id: 4, text: "Make a dinner", completed: false },
  ]);

  const [newTask, setNewTask] = useState("");
  const [error, setError] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTask.trim().length < 5) {
      setError("Task must be minimum 5 characters");
      return;
    }
    setTasks([
      ...tasks,
      { id: Date.now(), text: newTask.trim(), completed: false },
    ]);
    setNewTask("");
    setError("");
  };

  const handleToggle = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="todo-container">
      <TaskInput
        newTask={newTask}
        setNewTask={setNewTask}
        handleAddTask={handleAddTask}
        error={error}
      />
      <ul className="todo-list">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            handleToggle={handleToggle}
            handleDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}
