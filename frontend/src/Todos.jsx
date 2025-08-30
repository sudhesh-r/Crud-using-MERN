import { useEffect, useState } from "react";

function Todos() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(-1);

  // Edit Fields
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const apiUrl = "http://localhost:4000/api";

  const handleSubmit = () => {
    setError("");
    if (title.trim() !== "" && description.trim() !== "") {
      fetch(apiUrl + "/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      })
        .then((res) => {
          if (res.ok) {
            setTodos([...todos, { title, description }]);
            setTitle("");
            setDescription("");
            setMessage("Task added successfully!");
            setTimeout(() => setMessage(""), 3000);
          } else {
            setError("Unable to add task");
          }
        })
        .catch(() => setError("Unable to add task"));
    }
  };

  useEffect(() => {
    getItems();
  }, []);

  const getItems = () => {
    fetch(apiUrl + "/todos")
      .then((res) => res.json())
      .then((res) => setTodos(res));
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setEditTitle(item.title);
    setEditDescription(item.description);
  };

  const handleUpdate = () => {
    setError("");
    if (editTitle.trim() !== "" && editDescription.trim() !== "") {
      fetch(apiUrl + "/todos/" + editId, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle,
          description: editDescription,
        }),
      })
        .then((res) => {
          if (res.ok) {
            const updatedTodos = todos.map((item) =>
              item._id === editId
                ? { ...item, title: editTitle, description: editDescription }
                : item
            );
            setTodos(updatedTodos);
            setEditId(-1);
            setMessage("Task updated successfully!");
            setTimeout(() => setMessage(""), 3000);
          } else {
            setError("Unable to update task");
          }
        })
        .catch(() => setError("Unable to update task"));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      fetch(apiUrl + "/todos/" + id, { method: "DELETE" }).then(() => {
        setTodos(todos.filter((item) => item._id !== id));
      });
    }
  };

  return (
    <div className="container mt-4">
      {/* Header */}
      <div className="bg-primary text-light p-4 text-center rounded shadow">
        <h1 className="fw-bold">📌 To-Do List (MERN Stack)</h1>
      </div>

      {/* Add Task Section */}
      <div className="card shadow mt-4 p-4">
        <h3 className="text-center mb-3">Add a New Task</h3>
        {message && (
          <p className="alert alert-success text-center">{message}</p>
        )}
        <div className="row g-3">
          <div className="col-md-5">
            <input
              type="text"
              placeholder="Title"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="col-md-5">
            <input
              type="text"
              placeholder="Description"
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="col-md-2 d-grid">
            <button className="btn btn-success" onClick={handleSubmit}>
              ➕ Add Task
            </button>
          </div>
        </div>
        {error && <p className="text-danger text-center mt-2">{error}</p>}
      </div>

      {/* Tasks List */}
      <div className="mt-4">
        <h3 className="text-center">📝 Your Tasks</h3>
        {todos.length === 0 ? (
          <p className="text-muted text-center">No tasks available.</p>
        ) : (
          <div className="row">
            {todos.map((item) => (
              <div key={item._id} className="col-md-6 mb-3">
                <div className="card shadow p-3 border-0">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="w-75">
                      {editId !== item._id ? (
                        <>
                          <h5 className="fw-bold text-primary">{item.title}</h5>
                          <p className="text-muted mb-0">{item.description}</p>
                        </>
                      ) : (
                        <div className="d-flex gap-2">
                          <input
                            type="text"
                            placeholder="Title"
                            className="form-control"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                          />
                          <input
                            type="text"
                            placeholder="Description"
                            className="form-control"
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                          />
                        </div>
                      )}
                    </div>
                    <div className="d-flex flex-column gap-2">
                      {editId !== item._id ? (
                        <>
                          <button
                            className="btn btn-warning btn-sm"
                            onClick={() => handleEdit(item)}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(item._id)}
                          >
                            ❌ Delete
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="btn btn-success btn-sm"
                            onClick={handleUpdate}
                          >
                            ✅ Update
                          </button>
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => setEditId(-1)}
                          >
                            ❌ Cancel
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Todos;
