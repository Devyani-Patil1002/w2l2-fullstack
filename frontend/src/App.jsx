import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState("");

  const API = "http://localhost:5000";

  const getTasks = async () => {
    const response = await fetch(`${API}/api/tasks`);
    const data = await response.json();
    setTasks(data);
  };

  useEffect(() => {
    getTasks();
  }, []);

  const addTask = async () => {
    if (!name.trim()) return;

    await fetch(`${API}/api/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    setName("");
    getTasks();
  };

  return (
    <div className="app">
      <h1>Full Stack Task Manager</h1>
      <p>React + Node.js + MongoDB + Redis + Docker Compose</p>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your task"
      />

      <button onClick={addTask}>Add Task</button>

      <h2>My Tasks</h2>

      {tasks.map((task) => (
        <p key={task._id}>{task.name}</p>
      ))}
    </div>
  );
}

export default App;