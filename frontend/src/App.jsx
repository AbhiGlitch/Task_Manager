import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // GET - Fetch all tasks
  const fetchTasks = () => {
    fetch("http://127.0.0.1:8000/api/tasks/")
      .then((response) => response.json())
      .then((data) => {
        setTasks(data);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // POST - Add task
  const addTask = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:8000/api/tasks/", {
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
      .then((response) => response.json())
      .then(() => {
        setTitle("");
        setDescription("");
        fetchTasks();
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  // PUT - Update task
  const updateTask = (task) => {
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
      .then(() => {
        fetchTasks();
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  // DELETE - Delete task
  const deleteTask = (id) => {
    fetch(`http://127.0.0.1:8000/api/tasks/${id}/delete/`, {
      method: "DELETE",
    })
      .then((response) => {
        if (response.ok) {
          fetchTasks();
        }
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  return (
    <div>
      <h1>Task Manager</h1>

      {/* Add Task */}
      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      <hr />

      <h2>Tasks</h2>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <p>Status: {task.completed ? "Completed" : "Pending"}</p>

          <button onClick={() => updateTask(task)}>
            {task.completed ? "Mark Pending" : "Mark Complete"}
          </button>

          <button onClick={() => deleteTask(task.id)}>Delete</button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;
