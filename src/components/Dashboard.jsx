import React, { useState, useEffect } from "react";
import "./Login.css";

const Dashboard = ({ email }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  const handleSave = () => {
    const newTask = { title, description };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setTitle("");
    setDescription("");
    alert("Task saved!");
  };

  const handleUpdate = () => {
    if (selectedIndex === null) return alert("No task selected");
    const updatedTasks = [...tasks];
    updatedTasks[selectedIndex] = { title, description };
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setSelectedIndex(null);
    setTitle("");
    setDescription("");
    alert("Task updated!");
  };

  const handleDelete = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setTitle("");
    setDescription("");
    setSelectedIndex(null);
    alert("Task deleted!");
  };

  const handleSelect = (index) => {
    const task = tasks[index];
    setTitle(task.title);
    setDescription(task.description);
    setSelectedIndex(index);
  };

  const handleLogout = () => {
    localStorage.setItem("isLoggedIn", "false");
    localStorage.removeItem("currentUser");
    window.location.reload();
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome, {email}</h2>
        <div className="login-form">
          <input
            type="text"
            placeholder="Title"
            className="login-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Description"
            className="login-input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button className="login-button" onClick={handleSave}>
              Save
            </button>
            <button className="login-button" onClick={handleUpdate}>
              Update
            </button>
            <button
              className="login-button"
              onClick={() => {
                if (selectedIndex !== null) handleDelete(selectedIndex);
              }}
            >
              Delete
            </button>
          </div>

          <div style={{ marginTop: "20px" }}>
            <h4>Your Tasks:</h4>
            {tasks.map((task, index) => (
              <div
                key={index}
                style={{
                  border: "1px solid #ccc",
                  padding: "10px",
                  marginBottom: "10px",
                  cursor: "pointer",
                  background: selectedIndex === index ? "#e0f7fa" : "#fff",
                }}
                onClick={() => handleSelect(index)}
              >
                <strong>{task.title}</strong>
                <p>{task.description}</p>
              </div>
            ))}
          </div>

          <button
            className="login-button"
            onClick={handleLogout}
            style={{ marginTop: "10px", backgroundColor: "#dc3545" }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
