import React, { useState } from "react";
import { Task } from "./Task";

export const ToDoList = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const addTask = (task) => {
    setTasks([...tasks, {
      text: task,
      completed: false
    }]);
    setNewTask("");
  };

  const deleteTask = (key) => {
    const updatedTasks = tasks.filter((_, index) => index !== key);
    setTasks(updatedTasks);
  };
  const toggleTask = (key) => {
    const updatedTasks = tasks.map((task, index) => 
      index === key ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  return (
    <div>
      <h2>To-Do List</h2>
      <div className="task-input">
        <input
          type="text"
          placeholder="Add a new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={() => addTask(newTask)}>Add Task</button>
      </div>
      <ol className="task-list">
        {tasks.map((task, key) => (
          <Task 
            key={key} 
            task={task} 
            onDelete={() => deleteTask(key)} 
            onToggle={() => toggleTask(key)} 
          />
        ))}
      </ol>
    </div>
  );
};
