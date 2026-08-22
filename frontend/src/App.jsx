import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000/api/tasks/";

function App() {
  const [tasks, setTasks] = useState([]);

  // Add task states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Search and filter
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Edit task states
  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // =========================
  // GET - Fetch all tasks
  // =========================
  const fetchTasks = () => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch tasks");
        }

        return response.json();
      })
      .then((data) => {
        setTasks(data);
      })
      .catch((error) => {
        console.error("Error fetching tasks:", error);
      });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // =========================
  // POST - Add task
  // =========================
  const addTask = (e) => {
    e.preventDefault();

    fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        description: description,
        completed: false,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to add task");
        }

        return response.json();
      })
      .then(() => {
        setTitle("");
        setDescription("");

        fetchTasks();
      })
      .catch((error) => {
        console.error("Error adding task:", error);
      });
  };

  // =========================
  // PUT - Mark Complete/Pending
  // =========================
  const updateTask = (task) => {
    fetch(`${API_URL}${task.id}/`, {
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
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to update task");
        }

        return response.json();
      })
      .then(() => {
        fetchTasks();
      })
      .catch((error) => {
        console.error("Error updating task:", error);
      });
  };

  // =========================
  // DELETE - Delete task
  // =========================
  const deleteTask = (id) => {
    fetch(`${API_URL}${id}/delete/`, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to delete task");
        }

        fetchTasks();
      })
      .catch((error) => {
        console.error("Error deleting task:", error);
      });
  };

  // =========================
  // EDIT - Start editing
  // =========================
  const startEdit = (task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  // =========================
  // EDIT - Save changes
  // =========================
  const saveEdit = () => {
    if (!editingTask) {
      return;
    }

    if (!editTitle.trim() || !editDescription.trim()) {
      alert("Please fill in both fields.");
      return;
    }

    fetch(`${API_URL}${editingTask.id}/`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: editTitle,
        description: editDescription,
        completed: editingTask.completed,
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to edit task");
        }

        return response.json();
      })
      .then(() => {
        setEditingTask(null);
        setEditTitle("");
        setEditDescription("");

        fetchTasks();
      })
      .catch((error) => {
        console.error("Error editing task:", error);
      });
  };

  // =========================
  // Cancel edit
  // =========================
  const cancelEdit = () => {
    setEditingTask(null);
    setEditTitle("");
    setEditDescription("");
  };

  // =========================
  // Search + Filter
  // =========================
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "completed" && task.completed) ||
      (filter === "pending" && !task.completed);

    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="app">
      {/* =========================
          PAGE TITLE
      ========================= */}
      <h1>Task Manager</h1>

      {/* =========================
          ADD TASK FORM
      ========================= */}
      <form onSubmit={addTask} className="task-form">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">Add Task</button>
      </form>

      {/* =========================
          EDIT TASK FORM
      ========================= */}
      {editingTask && (
        <div className="edit-form">
          <h2>Edit Task</h2>

          <input
            type="text"
            placeholder="Task title"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Task description"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
          />

          <div className="edit-actions">
            <button type="button" onClick={saveEdit}>
              Save Changes
            </button>

            <button type="button" className="cancel-btn" onClick={cancelEdit}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* =========================
          TASK HEADER
      ========================= */}
      <div className="task-header">
        <h2>My Tasks</h2>

        <div className="filters">
          <button
            type="button"
            className={filter === "all" ? "active-filter" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            type="button"
            className={filter === "pending" ? "active-filter" : ""}
            onClick={() => setFilter("pending")}
          >
            Pending
          </button>

          <button
            type="button"
            className={filter === "completed" ? "active-filter" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>
      </div>

      {/* =========================
          SEARCH
      ========================= */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* =========================
          TASK LIST
      ========================= */}
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div className="no-tasks">
            <p>No tasks found.</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div className="task-card" key={task.id}>
              <div className="task-content">
                <h3>{task.title}</h3>

                <p>{task.description}</p>

                <span
                  className={
                    task.completed ? "status completed" : "status pending"
                  }
                >
                  {task.completed ? "Completed" : "Pending"}
                </span>
              </div>

              {/* =========================
                  TASK ACTIONS
              ========================= */}
              <div className="task-actions">
                <button
                  type="button"
                  className="edit-btn"
                  onClick={() => startEdit(task)}
                >
                  Edit
                </button>

                <button type="button" onClick={() => updateTask(task)}>
                  {task.completed ? "Mark Pending" : "Mark Complete"}
                </button>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
