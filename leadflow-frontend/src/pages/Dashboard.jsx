import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Dashboard() {
  const navigate = useNavigate();

  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  const [leads, setLeads] = useState([]);
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const statuses = [
    "NEW",
    "CONTACTED",
    "QUALIFIED",
    "PROPOSAL",
    "WON",
    "LOST",
  ];

  useEffect(() => {
    fetchLeads();
  }, [page, status]);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError("");

      let url = `/leads?page=${page}&size=10`;

      if (status) {
        url += `&status=${status}`;
      }

      const response = await api.get(url);

      setLeads(response.data.content);
      setTotalPages(response.data.totalPages);
      setTotalElements(response.data.totalElements);
    } catch (error) {
      console.error(error);
      setError("Unable to load leads.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusFilter = (e) => {
    setStatus(e.target.value);
    setPage(0);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const contactedCount = leads.filter(
    (lead) => lead.status === "CONTACTED"
  ).length;

  const unassignedCount = leads.filter(
    (lead) => !lead.assignedToName
  ).length;

  const getStatusClass = (leadStatus) => {
    return `status-badge status-${leadStatus.toLowerCase()}`;
  };

  return (
    <div className="dashboard-page">
      {/* HEADER */}
      <header className="dashboard-header">
        <div className="dashboard-header-inner">
          <div
            className="dashboard-logo"
            onClick={() => navigate("/dashboard")}
          >
            Lead<span>Flow</span>
          </div>

          <div className="dashboard-user">
            <div className="user-avatar">
              {name ? name.charAt(0).toUpperCase() : "U"}
            </div>

            <div className="user-text">
              <strong>{name}</strong>
              <span>{role}</span>
            </div>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="dashboard-main">
        <section className="welcome-panel">
          <div>
            <span className="welcome-label">
              LEAD MANAGEMENT
            </span>

            <h1>Lead Dashboard</h1>

            <p>
              {role === "ADMIN"
                ? "Manage all sales leads, assignments and customer opportunities."
                : "Manage and follow up on your assigned sales leads."}
            </p>
          </div>

          <div className="welcome-decoration">
            LF
          </div>
        </section>

        {/* STATS */}
        <section className="stats-grid">
          <div className="dashboard-stat blue-stat">
            <div className="stat-icon">L</div>

            <div>
              <span>Total Leads</span>
              <strong>{totalElements}</strong>
            </div>
          </div>

          <div className="dashboard-stat green-stat">
            <div className="stat-icon">C</div>

            <div>
              <span>Contacted</span>
              <strong>{contactedCount}</strong>
            </div>
          </div>

          <div className="dashboard-stat orange-stat">
            <div className="stat-icon">U</div>

            <div>
              <span>Unassigned</span>
              <strong>{unassignedCount}</strong>
            </div>
          </div>

          <div className="dashboard-stat purple-stat">
            <div className="stat-icon">D</div>

            <div>
              <span>Today</span>
              <strong className="date-value">
                {new Date().toLocaleDateString()}
              </strong>
            </div>
          </div>
        </section>

        {/* LEADS PANEL */}
        <section className="leads-panel">
  <div className="panel-header">
    <div>
      <h2>Sales Leads</h2>
      <p>View and manage leads from one workspace.</p>
    </div>

    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: "12px",
      }}
    >
      <div className="dashboard-filter">
        <label>Status Filter</label>

        <select
          value={status}
          onChange={handleStatusFilter}
        >
          <option value="">All Statuses</option>

          {statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <button
        className="new-lead-btn"
        onClick={() => navigate("/")}
      >
        + New Lead
      </button>
    </div>
  </div>

  {error && (
    <div className="dashboard-error">
      {error}
    </div>
  )}

  {loading ? (
    <div className="dashboard-empty">
      Loading leads...
    </div>
  ) : leads.length === 0 ? (
    <div className="dashboard-empty">
      No leads found for this filter.
    </div>
  ) : (
    <div className="dashboard-table-wrapper">
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Company</th>
            <th>Email</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Created</th>
            <th>Action</th>
          </tr>
        </thead>

                  <tbody>
                    {leads.map((lead) => (
                      <tr key={lead.id}>
                        <td>
                          <div className="lead-name-cell">
                            <div className="lead-avatar">
                              {lead.name
                                ?.charAt(0)
                                .toUpperCase()}
                            </div>

                            <strong>{lead.name}</strong>
                          </div>
                        </td>

                        <td>
                          {lead.company || "—"}
                        </td>

                        <td className="email-cell">
                          {lead.email}
                        </td>

                        <td>
                          <span
                            className={getStatusClass(
                              lead.status
                            )}
                          >
                            {lead.status}
                          </span>
                        </td>

                        <td>
                          {lead.assignedToName ? (
                            <span className="assigned-badge">
                              {lead.assignedToName}
                            </span>
                          ) : (
                            <span className="unassigned-badge">
                              Unassigned
                            </span>
                          )}
                        </td>

                        <td>
                          {new Date(
                            lead.createdAt
                          ).toLocaleDateString()}
                        </td>

                        <td>
                          <button
                            className="view-lead-btn"
                            onClick={() =>
                              navigate(
                                `/leads/${lead.id}`
                              )
                            }
                          >
                            View
                          </button>

                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="table-footer">
              <span>
                {totalElements} lead
                {totalElements !== 1 ? "s" : ""} found
              </span>

              {totalPages > 0 && (
                <div className="dashboard-pagination">
                  <button
                    disabled={page === 0}
                    onClick={() =>
                      setPage((current) => current - 1)
                    }
                  >
                    Previous
                  </button>

                  <span className="current-page">
                    {page + 1}
                  </span>

                  <button
                    disabled={
                      page + 1 >= totalPages
                    }
                    onClick={() =>
                      setPage((current) => current + 1)
                    }
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
        </section>
      </main>

      <footer className="dashboard-footer">
        <span>LeadFlow</span>
        <p>
          Built for{" "}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noreferrer"
          >
            Digital Heroes Training Task
          </a>
        </p>
      </footer>
    </div>
  );
}

export default Dashboard;