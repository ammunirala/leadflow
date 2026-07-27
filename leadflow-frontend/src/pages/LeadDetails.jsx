import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

function LeadDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const [lead, setLead] = useState(null);
  const [notes, setNotes] = useState([]);
  const [activities, setActivities] = useState([]);
  const [members, setMembers] = useState([]);

  const [noteText, setNoteText] = useState("");
  const [selectedMember, setSelectedMember] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [loading, setLoading] = useState(true);

  const statuses = [
    "NEW",
    "CONTACTED",
    "QUALIFIED",
    "PROPOSAL",
    "WON",
    "LOST",
  ];

  useEffect(() => {
    loadPage();
  }, [id]);

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const loadPage = async () => {
    try {
      setLoading(true);

      const [leadResponse, notesResponse, activitiesResponse] =
        await Promise.all([
          api.get(`/leads/${id}`),
          api.get(`/leads/${id}/notes`),
          api.get(`/leads/${id}/activities`),
        ]);

      setLead(leadResponse.data);
      setNotes(notesResponse.data);
      setActivities(activitiesResponse.data);
      setSelectedStatus(leadResponse.data.status);

      if (leadResponse.data.assignedToId) {
        setSelectedMember(
          String(leadResponse.data.assignedToId)
        );
      }

      if (role === "ADMIN") {
        const membersResponse = await api.get(
          "/admin/users/members"
        );

        setMembers(membersResponse.data);
      }
    } catch (error) {
      console.error(error);
      showMessage("Unable to load lead.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    try {
      await api.put(`/leads/${id}/status`, {
        status: selectedStatus,
      });

      showMessage(
        "Lead status updated successfully.",
        "success"
      );

      await loadPage();
    } catch (error) {
      showMessage(
        error.response?.data?.message ||
          "Unable to update status.",
        "error"
      );
    }
  };

  const handleAssign = async () => {
    if (!selectedMember) {
      showMessage("Please select a member.", "error");
      return;
    }

    try {
      await api.put(`/leads/${id}/assign`, {
        userId: Number(selectedMember),
      });

      showMessage(
        "Lead assigned successfully.",
        "success"
      );

      await loadPage();
    } catch (error) {
      showMessage(
        error.response?.data?.message ||
          "Unable to assign lead.",
        "error"
      );
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();

    if (!noteText.trim()) {
      showMessage("Please enter a note.", "error");
      return;
    }

    try {
      await api.post(`/leads/${id}/notes`, {
        note: noteText,
      });

      setNoteText("");

      showMessage(
        "Note added successfully.",
        "success"
      );

      await loadPage();
    } catch (error) {
      showMessage(
        error.response?.data?.message ||
          "Unable to add note.",
        "error"
      );
    }
  };

  if (loading) {
    return (
      <div className="lead-details-page">
        <div className="details-loading">
          Loading lead details...
        </div>
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="lead-details-page">
        <div className="details-loading">
          <h2>Lead not found</h2>

          <button
            className="details-primary-btn"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="lead-details-page">

      {/* HEADER */}

      <header className="details-header">
        <div className="details-header-inner">

          <div
            className="dashboard-logo"
            onClick={() => navigate("/dashboard")}
          >
            Lead<span>Flow</span>
          </div>

          <button
            className="details-back-btn"
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Dashboard
          </button>

        </div>
      </header>

      <main className="details-main">

        {/* HERO */}

        <section className="details-hero">

          <div className="details-avatar">
            {lead.name?.charAt(0).toUpperCase()}
          </div>

          <div className="details-hero-info">
            <span className="details-eyebrow">
              LEAD #{lead.id}
            </span>

            <h1>{lead.name}</h1>

            <p>
              {lead.company || "Individual Customer"}
            </p>
          </div>

          <div className="details-hero-status">
            <span>Current Status</span>

            <strong
              className={`status-badge status-${lead.status.toLowerCase()}`}
            >
              {lead.status}
            </strong>
          </div>

        </section>

        {message && (
          <div
            className={
              messageType === "error"
                ? "details-message details-message-error"
                : "details-message details-message-success"
            }
          >
            {message}
          </div>
        )}

        <div className="details-layout">

          {/* LEFT */}

          <div className="details-left">

            <section className="details-card">

              <div className="details-card-heading">
                <div>
                  <span>CONTACT</span>
                  <h2>Lead Information</h2>
                </div>
              </div>

              <div className="lead-information-grid">

                <div className="information-item">
                  <span>Email Address</span>
                  <strong>{lead.email}</strong>
                </div>

                <div className="information-item">
                  <span>Phone Number</span>
                  <strong>{lead.phone || "Not provided"}</strong>
                </div>

                <div className="information-item">
                  <span>Company</span>
                  <strong>{lead.company || "Not provided"}</strong>
                </div>

                <div className="information-item">
                  <span>Assigned To</span>
                  <strong>
                    {lead.assignedToName || "Unassigned"}
                  </strong>
                </div>

              </div>

              <div className="lead-message-box">
                <span>Customer Message</span>

                <p>
                  {lead.message || "No message provided."}
                </p>
              </div>

            </section>

            {/* NOTES */}

            <section className="details-card">

              <div className="details-card-heading">
                <div>
                  <span>COMMUNICATION</span>
                  <h2>Notes</h2>
                </div>

                <div className="details-count">
                  {notes.length}
                </div>
              </div>

              <form
                className="details-note-form"
                onSubmit={handleAddNote}
              >
                <textarea
                  value={noteText}
                  onChange={(e) =>
                    setNoteText(e.target.value)
                  }
                  placeholder="Write an update about this lead..."
                  rows="4"
                />

                <button
                  className="details-primary-btn"
                  type="submit"
                >
                  Add Note
                </button>
              </form>

              <div className="details-notes-list">

                {notes.length === 0 ? (
                  <div className="details-empty">
                    No notes have been added yet.
                  </div>
                ) : (
                  notes.map((note) => (
                    <div
                      className="details-note"
                      key={note.id}
                    >
                      <div className="note-avatar">
                        {note.createdBy
                          ?.charAt(0)
                          .toUpperCase() || "U"}
                      </div>

                      <div>
                        <div className="note-top">
                          <strong>
                            {note.createdBy || "Team Member"}
                          </strong>

                          <span>
                            {new Date(
                              note.createdAt
                            ).toLocaleString()}
                          </span>
                        </div>

                        <p>{note.note}</p>
                      </div>
                    </div>
                  ))
                )}

              </div>

            </section>

          </div>

          {/* RIGHT */}

          <div className="details-right">

            {/* STATUS */}

            <section className="details-card">

              <div className="details-card-heading">
                <div>
                  <span>ACTIONS</span>
                  <h2>Update Status</h2>
                </div>
              </div>

              <label className="details-label">
                Lead Status
              </label>

              <select
                className="details-select"
                value={selectedStatus}
                onChange={(e) =>
                  setSelectedStatus(e.target.value)
                }
              >
                {statuses.map((status) => (
                  <option
                    key={status}
                    value={status}
                  >
                    {status}
                  </option>
                ))}
              </select>

              <button
                className="details-primary-btn details-full-btn"
                onClick={handleStatusUpdate}
              >
                Update Status
              </button>

            </section>

            {/* ADMIN ASSIGN */}

            {role === "ADMIN" && (
              <section className="details-card">

                <div className="details-card-heading">
                  <div>
                    <span>ADMIN</span>
                    <h2>Assign Lead</h2>
                  </div>
                </div>

                <label className="details-label">
                  Sales Member
                </label>

                <select
                  className="details-select"
                  value={selectedMember}
                  onChange={(e) =>
                    setSelectedMember(e.target.value)
                  }
                >
                  <option value="">
                    Select Member
                  </option>

                  {members.map((member) => (
                    <option
                      key={member.id}
                      value={member.id}
                    >
                      {member.name} - {member.email}
                    </option>
                  ))}
                </select>

                <button
                  className="details-purple-btn details-full-btn"
                  onClick={handleAssign}
                >
                  Assign Lead
                </button>

              </section>
            )}

            {/* ACTIVITY */}

            <section className="details-card">

              <div className="details-card-heading">
                <div>
                  <span>HISTORY</span>
                  <h2>Activity Timeline</h2>
                </div>

                <div className="details-count">
                  {activities.length}
                </div>
              </div>

              <div className="activity-timeline">

                {activities.length === 0 ? (
                  <div className="details-empty">
                    No activity recorded yet.
                  </div>
                ) : (
                  activities.map((activity) => (
                    <div
                      className="timeline-item"
                      key={activity.id}
                    >
                      <div className="timeline-marker" />

                      <div className="timeline-content">
                        <strong>
                          {activity.action
                            ?.replaceAll("_", " ")}
                        </strong>

                        <p>{activity.details}</p>

                        <span>
                          {activity.performedBy ||
                            "System"}{" "}
                          •{" "}
                          {new Date(
                            activity.createdAt
                          ).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))
                )}

              </div>

            </section>

          </div>

        </div>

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

export default LeadDetails;