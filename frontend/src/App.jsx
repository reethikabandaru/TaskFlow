
import { useEffect, useMemo, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

const emptyForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadTasks() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load tasks.");
      }

      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  const stats = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter((task) => task.status === "Pending").length,
    progress: tasks.filter((task) => task.status === "In Progress").length,
    completed: tasks.filter((task) => task.status === "Completed").length,
  }), [tasks]);

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch =
        (task.title || "").toLowerCase().includes(query) ||
        (task.description || "").toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" || task.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      setError("Please enter a task title before saving.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setNotice("");

      const url = editingId ? `${API}/${editingId}` : API;
      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          title: form.title.trim(),
          description: form.description.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to save this task.");
      }

      setNotice(editingId ? "Task updated successfully." : "Task created successfully.");
      resetForm();
      await loadTasks();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  function startEdit(task) {
    setEditingId(task._id);
    setForm({
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "Medium",
      status: task.status || "Pending",
    });
    setError("");
    setNotice("");
    document.getElementById("task-form")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  async function deleteTask(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setError("");
      setNotice("");

      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete this task.");
      }

      if (editingId === id) resetForm();

      setNotice("Task deleted successfully.");
      await loadTasks();
    } catch (err) {
      setError(err.message || "Unable to delete this task.");
    }
  }

  function formatDate(value) {
    if (!value) return "Recently added";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Recently added";

    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label="TaskFlow home">
          <span className="brand-mark">T</span>
          <span>TaskFlow</span>
        </a>

        <div className="sidebar-label">WORKSPACE</div>
        <a className="nav-link active" href="#dashboard">
          <span className="nav-icon">▦</span>
          Dashboard
        </a>
        <a className="nav-link" href="#my-tasks">
          <span className="nav-icon">☑</span>
          My Tasks
        </a>

        <div className="sidebar-bottom">
          <div className="profile-avatar">TF</div>
          <div>
            <strong>My Workspace</strong>
            <span>Personal account</span>
          </div>
        </div>
      </aside>

      <main className="main-content" id="home">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / Dashboard</span>
            <h1>Dashboard</h1>
          </div>
          <div className="topbar-right">
            <span className="online-dot"></span>
            <span>Workspace active</span>
          </div>
        </header>

        <section className="welcome-section" id="dashboard">
          <div>
            <span className="welcome-tag">YOUR PRODUCTIVITY SPACE</span>
            <h2>Good work starts with a clear plan.</h2>
            <p>Organize your day, focus on priorities, and keep moving forward.</p>
          </div>
          <div className="welcome-art" aria-hidden="true">
            <div className="art-card">
              <span>✓</span>
              <div className="art-line"></div>
              <div className="art-line short"></div>
            </div>
            <div className="art-spark">✦</div>
          </div>
        </section>

        <section className="stats-grid" aria-label="Task statistics">
          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-icon blue">▤</span>
              <span className="stat-caption">ALL TASKS</span>
            </div>
            <strong>{stats.total}</strong>
            <span className="stat-description">Total tasks created</span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-icon orange">◷</span>
              <span className="stat-caption">PENDING</span>
            </div>
            <strong>{stats.pending}</strong>
            <span className="stat-description">Waiting to be started</span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-icon purple">↗</span>
              <span className="stat-caption">IN PROGRESS</span>
            </div>
            <strong>{stats.progress}</strong>
            <span className="stat-description">Currently in progress</span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-icon green">✓</span>
              <span className="stat-caption">COMPLETED</span>
            </div>
            <strong>{stats.completed}</strong>
            <span className="stat-description">Successfully completed</span>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel form-panel" id="task-form">
            <div className="panel-heading">
              <div>
                <span className="section-kicker">{editingId ? "UPDATE DETAILS" : "GET ORGANIZED"}</span>
                <h2>{editingId ? "Edit task" : "Create a task"}</h2>
                <p>{editingId ? "Make changes to your task below." : "Add a new task to your workspace."}</p>
              </div>
              <span className="heading-icon">＋</span>
            </div>

            <form onSubmit={handleSubmit} className="task-form">
              <label htmlFor="task-title">Task title <span>*</span></label>
              <input
                id="task-title"
                name="title"
                value={form.title}
                onChange={updateField}
                placeholder="e.g. Prepare project documentation"
                maxLength={100}
                required
              />

              <label htmlFor="task-description">Description</label>
              <textarea
                id="task-description"
                name="description"
                value={form.description}
                onChange={updateField}
                placeholder="Add a few details about this task..."
                rows="4"
                maxLength={500}
              />

              <div className="form-row">
                <div>
                  <label htmlFor="task-priority">Priority</label>
                  <select
                    id="task-priority"
                    name="priority"
                    value={form.priority}
                    onChange={updateField}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="task-status">Status</label>
                  <select
                    id="task-status"
                    name="status"
                    value={form.status}
                    onChange={updateField}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>

              {error && <div className="message error-message">{error}</div>}
              {notice && <div className="message success-message">{notice}</div>}

              <div className="form-actions">
                <button className="primary-button" type="submit" disabled={saving}>
                  {saving ? "Saving..." : editingId ? "Save changes" : "＋ Add task"}
                </button>
                {editingId && (
                  <button className="secondary-button" type="button" onClick={resetForm}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="panel tasks-panel" id="my-tasks">
            <div className="panel-heading tasks-heading">
              <div>
                <span className="section-kicker">YOUR WORKSPACE</span>
                <h2>My tasks</h2>
                <p>Everything you need to get done, in one place.</p>
              </div>
              <span className="task-count">{tasks.length} total</span>
            </div>

            <div className="search-wrap">
              <span className="search-icon">⌕</span>
              <input
                type="search"
                aria-label="Search tasks"
                placeholder="Search by task name or description..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              {search && (
                <button
                  className="clear-search"
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="filter-tabs">
              {["All", "Pending", "In Progress", "Completed"].map((item) => (
                <button
                  key={item}
                  type="button"
                  className={filter === item ? "filter-tab selected" : "filter-tab"}
                  onClick={() => setFilter(item)}
                >
                  {item}
                  {item === "All" && <span>{stats.total}</span>}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="empty-state">
                <div className="empty-symbol">◌</div>
                <h3>Loading your tasks...</h3>
                <p>Please wait a moment.</p>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-symbol">☑</div>
                <h3>{search ? "No matching tasks" : "Nothing here yet"}</h3>
                <p>
                  {search
                    ? "Try another search term or clear your search."
                    : "Create your first task using the form to get started."}
                </p>
                {search && (
                  <button className="secondary-button" onClick={() => setSearch("")}>
                    Clear search
                  </button>
                )}
              </div>
            ) : (
              <div className="task-list">
                {filteredTasks.map((task) => (
                  <article className="task-item" key={task._id}>
                    <div className="task-item-main">
                      <div className="task-title-row">
                        <h3>{task.title}</h3>
                        <span className={`priority-badge ${(task.priority || "Medium").toLowerCase()}`}>
                          {task.priority || "Medium"} priority
                        </span>
                      </div>
                      <p className="task-description">
                        {task.description || "No description added."}
                      </p>
                      <div className="task-meta">
                        <span className={`status-badge ${(task.status || "Pending").toLowerCase().replace(" ", "-")}`}>
                          <span className="status-dot"></span>
                          {task.status || "Pending"}
                        </span>
                        <span className="task-date">Added {formatDate(task.createdAt)}</span>
                      </div>
                    </div>
                    <div className="task-actions">
                      <button type="button" onClick={() => startEdit(task)} className="edit-button">
                        Edit
                      </button>
                      <button type="button" onClick={() => deleteTask(task._id)} className="delete-button">
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="list-footer">
              Showing {filteredTasks.length} of {tasks.length} tasks
            </div>
          </div>
        </section>

        <footer className="app-footer">
          <span>© {new Date().getFullYear()} TaskFlow</span>
          <span>Stay organized. Get things done.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
