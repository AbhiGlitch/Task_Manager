import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchTasks = () => {
    fetch("http://127.0.0.1:8000/api/tasks/")
      .then((response) => response.json())
      .then((data) => setTasks(data))
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = () => {
    if (title.trim() === "") {
      alert("Please enter a task");
      return;
    }

    fetch("http://127.0.0.1:8000/api/tasks/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        description: "",
        completed: false,
      }),
    })
      .then((response) => response.json())
      .then(() => {
        setTitle("");
        fetchTasks();
      })
      .catch((error) => console.log(error));
  };

  const deleteTask = (id) => {
    fetch(`http://127.0.0.1:8000/api/tasks/${id}/`, {
      method: "DELETE",
    })
      .then(() => fetchTasks())
      .catch((error) => console.log(error));
  };

  const toggleComplete = (task) => {
    fetch(`http://127.0.0.1:8000/api/tasks/${task.id}/`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: task.title,
        description: task.description,
        completed: !task.completed,
      }),
    })
      .then((response) => response.json())
      .then(() => fetchTasks())
      .catch((error) => console.log(error));
  };

  const startEdit = (task) => {
    setEditId(task.id);
    setEditTitle(task.title);
  };

  const saveEdit = (task) => {
    if (editTitle.trim() === "") {
      alert("Task title cannot be empty");
      return;
    }

    fetch(`http://127.0.0.1:8000/api/tasks/${task.id}/`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: editTitle,
        description: task.description,
        completed: task.completed,
      }),
    })
      .then((response) => response.json())
      .then(() => {
        setEditId(null);
        setEditTitle("");
        fetchTasks();
      })
      .catch((error) => console.log(error));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  // Task counts
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter((task) => task.completed).length;

  const pendingTasks = tasks.filter((task) => !task.completed).length;

  return (
    <div className="container">
      <h1>Task Manager</h1>

      {/* Add Task */}
      <div className="task-form">
        <input
          type="text"
          placeholder="Enter a task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      {/* Task Counter */}
      <div className="task-stats">
        <span>Total: {totalTasks}</span>
        <span>Pending: {pendingTasks}</span>
        <span>Completed: {completedTasks}</span>
      </div>

      {/* Filters */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>

        <button onClick={() => setFilter("pending")}>Pending</button>

        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      {/* Task List */}
      <div className="task-list">
        {filteredTasks.map((task) => (
          <div className="task" key={task.id}>
            {editId === task.id ? (
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
            ) : (
              <span
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                }}
              >
                {task.title}
              </span>
            )}

            <div>
              {editId === task.id ? (
                <button onClick={() => saveEdit(task)}>Save</button>
              ) : (
                <button onClick={() => startEdit(task)}>Edit</button>
              )}

              <button onClick={() => toggleComplete(task)}>
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
