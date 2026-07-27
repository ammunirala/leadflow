import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setStatus("");
      setIsError(false);

      await api.post("/public/leads", form);

      setStatus(
        "Thank you. Your enquiry has been submitted successfully."
      );

      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });
    } catch (error) {
      setIsError(true);
      setStatus(
        error.response?.data?.message ||
          "Unable to submit your enquiry."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-content">
          <h1>
            Lead<span className="brand-accent">Flow</span>
          </h1>

          <p>
            A simple workspace for capturing, organizing and
            managing sales opportunities from first contact to close.
          </p>

          <Link className="btn btn-primary" to="/login">
            Team Login
          </Link>
        </div>
      </section>

      <section className="public-form-section">
        <div className="app-container">
          <div className="card lead-form-card">
            <h2>Let's Talk</h2>

            <p className="page-subtitle">
              Tell us what you need and our team will get back to you.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Name *</label>
                <input
                  className="form-control"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email *</label>
                <input
                  className="form-control"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  className="form-control"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone number"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Company</label>
                <input
                  className="form-control"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Company name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  How can we help?
                </label>

                <textarea
                  className="form-control"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us a little about your requirements..."
                />
              </div>

              <button
                className="btn btn-primary"
                type="submit"
                disabled={submitting}
              >
                {submitting
                  ? "Submitting..."
                  : "Submit Enquiry"}
              </button>
            </form>

            {status && (
              <div
                className={`message ${
                  isError
                    ? "message-error"
                    : "message-success"
                }`}
              >
                {status}
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="footer">
        Built for{" "}
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noreferrer"
        >
          Digital Heroes Training Task
        </a>
      </footer>
    </div>
  );
}

export default Home;