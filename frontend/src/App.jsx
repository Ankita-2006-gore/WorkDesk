import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api";

function App() {
  const [token, setToken] = useState(localStorage.getItem("workdesk_token") || "");
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("workdesk_user") || "null")
  );
  const [tickets, setTickets] = useState([]);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [authMode, setAuthMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [ticketForm, setTicketForm] = useState({
    title: "",
    description: "",
    category: "IT Support",
    priority: "medium",
  });

  const [comment, setComment] = useState("");

  const request = async (path, options = {}) => {
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  };

  const loadTickets = async () => {
    try {
      const data = await request("/tickets");
      setTickets(data.tickets || []);
    } catch (err) {
      setError(err.message);
    }
  };

  const loadTicket = async (id) => {
    try {
      const data = await request(`/tickets/${id}`);
      setSelected(data.ticket);
      setPage("details");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (token && user) {
      loadTickets();
    }
  }, [token, user]);

  const handleAuth = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const endpoint = authMode === "login" ? "/auth/login" : "/auth/register";
      const data = await request(endpoint, {
        method: "POST",
        body: JSON.stringify(authForm),
      });

      if (authMode === "register") {
        setNotice("Account created successfully. Please log in.");
        setAuthMode("login");
      } else {
        localStorage.setItem("workdesk_token", data.token);
        localStorage.setItem("workdesk_user", JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
        setNotice("Welcome to WorkDesk!");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("workdesk_token");
    localStorage.removeItem("workdesk_user");
    setToken("");
    setUser(null);
    setTickets([]);
    setSelected(null);
    setPage("dashboard");
    setNotice("");
    setError("");
  };

  const createTicket = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      await request("/tickets", {
        method: "POST",
        body: JSON.stringify(ticketForm),
      });

      setTicketForm({
        title: "",
        description: "",
        category: "IT Support",
        priority: "medium",
      });

      await loadTickets();
      setPage("dashboard");
      setNotice("Your ticket has been created successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addComment = async (event) => {
    event.preventDefault();
    if (!comment.trim() || !selected) return;

    try {
      await request(`/tickets/${selected._id}/comments`, {
        method: "POST",
        body: JSON.stringify({ message: comment }),
      });

      setComment("");
      await loadTicket(selected._id);
      await loadTickets();
      setNotice("Comment added successfully.");
    } catch (err) {
      setError(err.message);
    }
  };

  const updateTicket = async (updates) => {
    if (!selected) return;

    try {
      await request(`/tickets/${selected._id}`, {
        method: "PATCH",
        body: JSON.stringify(updates),
      });

      await loadTicket(selected._id);
      await loadTickets();
      setNotice("Ticket updated successfully.");
    } catch (err) {
      setError(err.message);
    }
  };

  const statusClass = (status) => status?.toLowerCase().replace("-", "") || "open";

  if (!token || !user) {
    return (
      <main className="auth-page">
        <section className="auth-intro">
          <div className="brand"><span className="brand-icon">W</span> WorkDesk</div>
          <div className="intro-content">
            <span className="eyebrow">EMPLOYEE SUPPORT PORTAL</span>
            <h1>Work better.<br />Resolve faster.</h1>
            <p>A simple place to raise workplace issues, track requests and get the support you need.</p>
            <div className="intro-points">
  <div className="intro-point">
    <span className="check-icon">✓</span>
    <span>Easy ticket management</span>
  </div>
  <div className="intro-point">
    <span className="check-icon">✓</span>
    <span>Real-time status tracking</span>
  </div>
  <div className="intro-point">
    <span className="check-icon">✓</span>
    <span>Centralised employee support</span>
  </div>
</div>

<div className="auth-preview">
  <div className="preview-top">
    <span className="preview-dot"></span>
    <span>WORKSPACE OVERVIEW</span>
  </div>
  <div className="preview-ticket">
    <div>
      <strong>IT Support Request</strong>
      <small>Ticket #WD-1024</small>
    </div>
    <span className="preview-status">In Progress</span>
  </div>
  <div className="preview-progress">
    <span></span>
  </div>
  <small className="preview-caption">Your workplace requests, organised in one place.</small>
</div>
          </div>
          <div className="intro-footer">WorkDesk · Employee Helpdesk System</div>
        </section>

        <section className="auth-panel">
          <form className="auth-card" onSubmit={handleAuth}>
            <span className="eyebrow">{authMode === "login" ? "WELCOME BACK" : "GET STARTED"}</span>
            <h2>{authMode === "login" ? "Sign in to WorkDesk" : "Create your account"}</h2>
            <p className="muted">
              {authMode === "login"
                ? "Enter your details to access your workspace."
                : "Register as an employee to get started."}
            </p>

            {authMode === "register" && (
              <label>Full name
                <input required value={authForm.name}
                  onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                  placeholder="Enter your name" />
              </label>
            )}

            <label>Email address
              <input type="email" required value={authForm.email}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                placeholder="you@example.com" />
            </label>

            <label className="password-label">Password
  <div className="password-wrapper">
    <input
      type={showPassword ? "text" : "password"}
      required
      minLength="6"
      value={authForm.password}
      onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
      placeholder="Enter your password"
    />
    <button
      type="button"
      className="show-password-btn"
      onClick={() => setShowPassword(!showPassword)}
    >
      {showPassword ? "Hide" : "Show"}
    </button>
  </div>
</label>

            {error && <div className="alert error">{error}</div>}
            {notice && <div className="alert success">{notice}</div>}

            <button className="primary-btn full-btn" disabled={loading}>
              {loading ? "Please wait..." : authMode === "login" ? "Sign in →" : "Create account →"}
            </button>

            <p className="auth-switch">
              {authMode === "login" ? "Don't have an account?" : "Already registered?"}
              <button type="button" className="text-btn"
                onClick={() => { setAuthMode(authMode === "login" ? "register" : "login"); setError(""); setNotice(""); }}>
                {authMode === "login" ? "Create account" : "Sign in"}
              </button>
            </p>
          </form>
        </section>
      </main>
    );
  }

  const openCount = tickets.filter((t) => t.status === "open").length;
  const progressCount = tickets.filter((t) => t.status === "in-progress").length;
  const resolvedCount = tickets.filter((t) => t.status === "resolved").length;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-icon">W</span> WorkDesk</div>
        <div className="side-label">WORKSPACE</div>

        <button className={`nav-item ${page === "dashboard" ? "active" : ""}`}
          onClick={() => { setPage("dashboard"); setSelected(null); setError(""); }}>
          <span>▦</span> Dashboard
        </button>

        <button className={`nav-item ${page === "create" ? "active" : ""}`}
          onClick={() => { setPage("create"); setError(""); }}>
          <span>＋</span> Create ticket
        </button>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">{user.name?.charAt(0).toUpperCase()}</div>
            <div className="profile-info">
              <strong>{user.name}</strong>
              <small>{user.role}</small>
            </div>
          </div>
          <button className="logout-btn" onClick={logout}>↪ Sign out</button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / </span>
            <strong>{page === "details" ? "Ticket details" : page === "create" ? "New ticket" : "Dashboard"}</strong>
          </div>
          <div className="top-user"><span className="online-dot"></span> {user.name}</div>
        </header>

        <div className="content">
          {error && <div className="alert error">{error}<button onClick={() => setError("")}>×</button></div>}
          {notice && <div className="alert success">{notice}<button onClick={() => setNotice("")}>×</button></div>}

          {page === "dashboard" && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">OVERVIEW</span>
                  <h1>{user.role === "support" ? "Support dashboard" : "My workspace"}</h1>
                  <p className="muted">Here's what's happening with your support tickets.</p>
                </div>
                {user.role === "employee" && (
                  <button className="primary-btn" onClick={() => { setPage("create"); setError(""); }}>＋ Create ticket</button>
                )}
              </div>

              <section className="stats-grid">
                <div className="stat-card"><span className="stat-icon purple">▦</span><span className="stat-label">Total tickets</span><strong>{tickets.length}</strong><small>All your requests</small></div>
                <div className="stat-card"><span className="stat-icon orange">◷</span><span className="stat-label">Open</span><strong>{openCount}</strong><small>Waiting for support</small></div>
                <div className="stat-card"><span className="stat-icon blue">↻</span><span className="stat-label">In progress</span><strong>{progressCount}</strong><small>Being worked on</small></div>
                <div className="stat-card"><span className="stat-icon green">✓</span><span className="stat-label">Resolved</span><strong>{resolvedCount}</strong><small>Successfully completed</small></div>
              </section>

              <section className="tickets-section">
                <div className="section-heading">
                  <div><h2>{user.role === "support" ? "All support tickets" : "Recent tickets"}</h2><p className="muted">Select a ticket to see more information.</p></div>
                  <button className="secondary-btn" onClick={loadTickets}>↻ Refresh</button>
                </div>

                {tickets.length === 0 ? (
                  <div className="empty-state"><div className="empty-icon">▤</div><h3>No tickets yet</h3><p>Your tickets will appear here when they are created.</p></div>
                ) : (
                  <div className="table-wrap">
                    <table>
                      <thead><tr><th>Ticket</th><th>Category</th><th>Priority</th><th>Status</th><th>Created</th><th></th></tr></thead>
                      <tbody>
                        {tickets.map((ticket) => (
                          <tr key={ticket._id} onClick={() => loadTicket(ticket._id)}>
                            <td><strong>{ticket.title}</strong><small>#{ticket._id.slice(-6)}</small></td>
                            <td>{ticket.category}</td>
                            <td><span className={`priority ${ticket.priority}`}>{ticket.priority}</span></td>
                            <td><span className={`status ${statusClass(ticket.status)}`}>{ticket.status}</span></td>
                            <td>{new Date(ticket.createdAt).toLocaleDateString()}</td>
                            <td><button className="view-btn" onClick={(e) => { e.stopPropagation(); loadTicket(ticket._id); }}>View →</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          )}

          {page === "create" && (
            <section className="form-card">
              <span className="eyebrow">NEW REQUEST</span>
              <h1>Create a support ticket</h1>
              <p className="muted">Describe the issue so our support team can help you.</p>
              <form onSubmit={createTicket}>
                <label>Ticket title
                  <input required maxLength="100" value={ticketForm.title}
                    onChange={(e) => setTicketForm({ ...ticketForm, title: e.target.value })}
                    placeholder="e.g. Laptop not starting" />
                </label>
                <label>Description
                  <textarea required rows="5" value={ticketForm.description}
                    onChange={(e) => setTicketForm({ ...ticketForm, description: e.target.value })}
                    placeholder="Explain the issue in detail..." />
                </label>
                <div className="form-row">
                  <label>Category
                    <select value={ticketForm.category}
                      onChange={(e) => setTicketForm({ ...ticketForm, category: e.target.value })}>
                      <option>IT Support</option><option>Hardware</option><option>Software</option><option>Network</option><option>Other</option>
                    </select>
                  </label>
                  <label>Priority
                    <select value={ticketForm.priority}
                      onChange={(e) => setTicketForm({ ...ticketForm, priority: e.target.value })}>
                      <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
                    </select>
                  </label>
                </div>
                <div className="form-actions">
                  <button type="button" className="secondary-btn" onClick={() => setPage("dashboard")}>Cancel</button>
                  <button className="primary-btn" disabled={loading}>{loading ? "Submitting..." : "Submit ticket →"}</button>
                </div>
              </form>
            </section>
          )}

          {page === "details" && selected && (
            <section className="details-layout">
              <div className="details-main">
                <button className="back-btn" onClick={() => setPage("dashboard")}>← Back to dashboard</button>
                <div className="details-card">
                  <div className="details-title-row">
                    <div><span className="eyebrow">TICKET #{selected._id.slice(-6)}</span><h1>{selected.title}</h1></div>
                    <span className={`status ${statusClass(selected.status)}`}>{selected.status}</span>
                  </div>
                  <p className="ticket-description">{selected.description}</p>
                  <div className="detail-meta">
                    <div><small>CATEGORY</small><strong>{selected.category}</strong></div>
                    <div><small>PRIORITY</small><strong className={`priority ${selected.priority}`}>{selected.priority}</strong></div>
                    <div><small>CREATED</small><strong>{new Date(selected.createdAt).toLocaleDateString()}</strong></div>
                  </div>
                  <div className="comments-area">
                    <h2>Comments ({selected.comments?.length || 0})</h2>
                    {selected.comments?.length ? selected.comments.map((item) => (
                      <div className="comment" key={item._id}>
                        <div className="avatar small-avatar">{item.author?.name?.charAt(0)?.toUpperCase() || "U"}</div>
                        <div><strong>{item.author?.name || "User"}</strong><small>{new Date(item.date).toLocaleString()}</small><p>{item.message}</p></div>
                      </div>
                    )) : <p className="muted">No comments yet.</p>}
                    <form className="comment-form" onSubmit={addComment}>
                      <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Write a comment..." required />
                      <button className="primary-btn">Send</button>
                    </form>
                  </div>
                </div>
              </div>

              <aside className="details-side">
                <div className="details-card">
                  <h3>Ticket information</h3>
                  <div className="side-detail"><small>Created by</small><strong>{selected.createdBy?.name || "Employee"}</strong></div>
                  <div className="side-detail"><small>Assigned to</small><strong>{selected.assignedTo?.name || "Unassigned"}</strong></div>
                  {user.role === "support" && (
                    <div className="support-actions">
                      <button className="secondary-btn full-btn" onClick={() => updateTicket({ assignedTo: user.id })}>Assign to me</button>
                      <label>Update status
                        <select value={selected.status} onChange={(e) => updateTicket({ status: e.target.value })}>
                          <option value="open">Open</option>
                          <option value="in-progress">In progress</option>
                          <option value="resolved">Resolved</option>
                        </select>
                      </label>
                    </div>
                  )}
                </div>
              </aside>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
