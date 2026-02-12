import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [userCount, setUserCount] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);

  const navigate = useNavigate();

  // Decode JWT to check role
  const checkAdmin = () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      if (payload.role === "admin") {
        setIsAdmin(true);
      }
    } catch {
      setIsAdmin(false);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks/");
      setTasks(res.data);
    } catch {
      alert("Unauthorized");
      navigate("/");
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users/");
      setUserCount(res.data.length);
    } catch {
      // Not admin, ignore silently
    }
  };

  useEffect(() => {
    checkAdmin();
    fetchTasks();
    fetchUsers();
  }, []);

  // CREATE
  const createTask = async () => {
    if (!title || !description) return;

    await API.post("/tasks/", { title, description });

    setTitle("");
    setDescription("");
    fetchTasks();
  };

  // DELETE
  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  // START EDIT
  const startEdit = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDescription(task.description);
  };

  // UPDATE
  const updateTask = async () => {
    await API.put(`/tasks/${editingId}`, {
      title,
      description,
    });

    setEditingId(null);
    setTitle("");
    setDescription("");
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
  <div className="container">
    <h2>Dashboard</h2>

    <div className="stats">
      <p>Total Tasks: {tasks.length}</p>
      {isAdmin && <p>Total Users: {userCount}</p>}
    </div>

    <div style={{ marginBottom: "20px" }}>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {editingId ? (
        <button onClick={updateTask} className="secondary">
          Update Task
        </button>
      ) : (
        <button onClick={createTask}>Add Task</button>
      )}
    </div>

    {tasks.map((task) => (
      <div key={task.id} className="task-card">
        <strong>{task.title}</strong>
        <p>{task.description}</p>

        {isAdmin && task.owner_email && (
          <div className="owner">
            Owner: {task.owner_email}
          </div>
        )}

        <div className="task-actions">
          <button
            onClick={() => startEdit(task)}
            className="secondary"
            style={{ marginRight: "6px" }}
          >
            Edit
          </button>

          <button
            onClick={() => deleteTask(task.id)}
            className="danger"
          >
            Delete
          </button>
        </div>
      </div>
    ))}

    <button
      onClick={logout}
      className="danger"
      style={{ marginTop: "20px" }}
    >
      Logout
    </button>
  </div>
);

}
