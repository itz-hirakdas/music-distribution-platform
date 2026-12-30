
import { useState } from "react";
import {
  Headphones,
  MessageCircle,
  Send,
  FileText,
  ChevronDown,
  ChevronUp,
  CircleHelp,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  ShieldCheck,
  Crown,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";

const faqs = [
  {
    question: "How do I upload my music?",
    answer:
      "Open Upload Music from your dashboard, complete the release information, upload your audio and artwork, then submit your release for review.",
  },
  {
    question: "How long does QC review take?",
    answer:
      "Your release will be reviewed by the APD Records team. You can track its review status in the My Releases section.",
  },
  {
    question: "Why was my release rejected?",
    answer:
      "A release may be rejected because of metadata errors, artwork issues, audio quality, or rights-related concerns. Check the review feedback in your release details.",
  },
  {
    question: "Where can I see my streaming analytics?",
    answer:
      "Visit the Analytics section to explore your release performance and available platform statistics.",
  },
  {
    question: "Where can I check my earnings?",
    answer:
      "Visit the Earnings section to view your earnings summary and transaction history when reporting data is available.",
  },
];

export default function Support() {
  const { user } = useAuth();
  const isArtistPro = user?.role === "artist_pro";

  const [activeFaq, setActiveFaq] = useState(null);

  const [ticket, setTicket] = useState({
    subject: "",
    category: "Release Issues",
    priority: "Normal",
    releaseId: "",
    message: "",
  });

  const [tickets, setTickets] = useState([
    {
      id: "APD-TKT-1001",
      subject: "Release status enquiry",
      category: "Release Issues",
      status: "In Progress",
      date: "24 Dec 2026",
    },
    {
      id: "APD-TKT-1002",
      subject: "Artwork review question",
      category: "QC & Review",
      status: "Resolved",
      date: "22 Dec 2026",
    },
  ]);

  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const newTicket = {
      id: `APD-TKT-${1000 + tickets.length + 1}`,
      subject: ticket.subject.trim(),
      category: ticket.category,
      status: "Open",
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    setTickets((previous) => [newTicket, ...previous]);

    setTicket({
      subject: "",
      category: "Release Issues",
      priority: "Normal",
      releaseId: "",
      message: "",
    });

    setShowForm(false);
    alert("Demo ticket created successfully.");
  };

  return (
    <div className={`support-page ${isArtistPro ? "support-page-pro" : ""}`}>
      {/* HEADER */}
      <div className="support-heading">
        <div>
          <h1>Help & Support</h1>
          <p>
            Need assistance? Our support center is here to help you.
          </p>
        </div>

        <div className="support-heading-icon">
          <Headphones size={25} />
        </div>
      </div>

      {/* ARTIST PRO BANNER */}
      {isArtistPro && (
        <div className="support-pro-banner">
          <div className="support-pro-icon">
            <Crown size={24} />
          </div>

          <div className="support-pro-content">
            <strong>Artist Pro Support</strong>
            <p>
              Your professional workspace includes a dedicated support
              experience. Identify your Pro account when submitting
              support requests.
            </p>
          </div>

          <span className="support-pro-badge">
            <Sparkles size={12} />
            PRO
          </span>
        </div>
      )}

      {/* HERO */}
      <section className="support-hero">
        <div className="support-hero-content">
          <span className="support-hero-tag">
            <MessageCircle size={14} />
            APD RECORDS SUPPORT CENTER
          </span>

          <h2>How can we help you?</h2>

          <p>
            Find answers, report an issue, or contact our support team.
          </p>

          <button
            type="button"
            className="support-primary-btn"
            onClick={() => setShowForm(true)}
          >
            <Plus size={17} />
            Create Support Ticket
          </button>
        </div>

        <div className="support-hero-art">
          <div className="support-art-circle">
            <Headphones size={58} />
          </div>
          <div className="support-art-dot dot-one" />
          <div className="support-art-dot dot-two" />
          <div className="support-art-dot dot-three" />
        </div>
      </section>

      {/* QUICK HELP */}
      <div className="support-quick-grid">
        <div className="support-quick-card">
          <div className="support-quick-icon">
            <FileText size={21} />
          </div>
          <div>
            <h3>Release Support</h3>
            <p>Upload, metadata and distribution issues.</p>
          </div>
        </div>

        <div className="support-quick-card">
          <div className="support-quick-icon">
            <ShieldCheck size={21} />
          </div>
          <div>
            <h3>QC & Verification</h3>
            <p>Review feedback and account assistance.</p>
          </div>
        </div>

        <div className="support-quick-card">
          <div className="support-quick-icon">
            <CircleHelp size={21} />
          </div>
          <div>
            <h3>Account Help</h3>
            <p>Login, profile and account settings.</p>
          </div>
        </div>
      </div>

      {/* TICKET FORM */}
      {showForm && (
        <section className="support-card">
          <div className="support-card-heading">
            <div>
              <h2>
                {isArtistPro
                  ? "Create Pro Support Request"
                  : "Create Support Ticket"}
              </h2>
              <p>
                Describe your issue so our team can review it.
              </p>
            </div>

            <button
              type="button"
              className="support-close-btn"
              onClick={() => setShowForm(false)}
              aria-label="Close support form"
            >
              ×
            </button>
          </div>

          {isArtistPro && (
            <div className="support-pro-form-note">
              <Crown size={16} />
              <span>
                This request is being created from an Artist Pro account.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="support-form">
            <div className="support-form-grid">
              <div className="support-field">
                <label htmlFor="support-subject">Subject</label>
                <input
                  id="support-subject"
                  type="text"
                  placeholder="Enter ticket subject"
                  value={ticket.subject}
                  onChange={(event) =>
                    setTicket({
                      ...ticket,
                      subject: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="support-field">
                <label htmlFor="support-category">Category</label>
                <select
                  id="support-category"
                  value={ticket.category}
                  onChange={(event) =>
                    setTicket({
                      ...ticket,
                      category: event.target.value,
                    })
                  }
                >
                  <option>Release Issues</option>
                  <option>QC & Review</option>
                  <option>Distribution Issues</option>
                  <option>Analytics & Earnings</option>
                  <option>Account & Verification</option>
                  <option>Technical Issues</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="support-field">
                <label htmlFor="support-priority">Priority</label>
                <select
                  id="support-priority"
                  value={ticket.priority}
                  onChange={(event) =>
                    setTicket({
                      ...ticket,
                      priority: event.target.value,
                    })
                  }
                >
                  <option>Low</option>
                  <option>Normal</option>
                  <option>High</option>
                </select>
              </div>

              <div className="support-field">
                <label htmlFor="support-release-id">
                  Release ID (Optional)
                </label>
                <input
                  id="support-release-id"
                  type="text"
                  placeholder="e.g. APD-1001"
                  value={ticket.releaseId}
                  onChange={(event) =>
                    setTicket({
                      ...ticket,
                      releaseId: event.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="support-field">
              <label htmlFor="support-message">
                Describe Your Issue
              </label>
              <textarea
                id="support-message"
                rows="5"
                placeholder="Explain your issue in detail..."
                value={ticket.message}
                onChange={(event) =>
                  setTicket({
                    ...ticket,
                    message: event.target.value,
                  })
                }
                required
              />
            </div>

            <div className="support-form-actions">
              <button
                type="button"
                className="support-cancel-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button type="submit" className="support-submit-btn">
                <Send size={16} />
                Submit Ticket
              </button>
            </div>
          </form>
        </section>
      )}

      {/* MY TICKETS */}
      <section className="support-card">
        <div className="support-card-heading">
          <div>
            <h2>My Support Tickets</h2>
            <p>Track your previous support requests.</p>
          </div>

          <button
            type="button"
            className="support-new-ticket-btn"
            onClick={() => setShowForm(true)}
          >
            <Plus size={15} />
            New Ticket
          </button>
        </div>

        <div className="support-ticket-list">
          {tickets.map((item) => (
            <div className="support-ticket-row" key={item.id}>
              <div className="support-ticket-icon">
                <MessageCircle size={19} />
              </div>

              <div className="support-ticket-info">
                <strong>{item.subject}</strong>
                <span>
                  {item.id} · {item.category} · {item.date}
                </span>
              </div>

              <span
                className={`support-ticket-status ${
                  item.status === "Resolved"
                    ? "resolved"
                    : item.status === "In Progress"
                      ? "progress"
                      : "open"
                }`}
              >
                {item.status === "Resolved" ? (
                  <CheckCircle size={13} />
                ) : item.status === "In Progress" ? (
                  <Clock size={13} />
                ) : (
                  <AlertCircle size={13} />
                )}
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="support-card">
        <div className="support-card-heading">
          <div>
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to common questions.</p>
          </div>
        </div>

        <div className="support-faq-list">
          {faqs.map((faq, index) => (
            <div className="support-faq-item" key={index}>
              <button
                type="button"
                className="support-faq-question"
                onClick={() =>
                  setActiveFaq(activeFaq === index ? null : index)
                }
                aria-expanded={activeFaq === index}
              >
                <span>{faq.question}</span>

                {activeFaq === index ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>

              {activeFaq === index && (
                <div className="support-faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="support-contact-card">
        <div className="support-contact-icon">
          <MessageCircle size={21} />
        </div>

        <div>
          <h3>Still need help?</h3>
          <p>
            Contact the APD Records support team for further assistance.
          </p>
          <span>Support email will be configured before launch.</span>
        </div>
      </section>
    </div>
  );
}
