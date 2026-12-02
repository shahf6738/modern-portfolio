import { useState } from "react";
import emailjs from "emailjs-com";
import data from "../data/portfolio";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  return (
    <section id="contact" className="section animate-in">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-grid">
        <div className="contact-info-card glass-card">
          <h3>Let's connect</h3>
          <p className="contact-tagline">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions.
          </p>

          <div className="contact-details">
            <div className="detail-item">
              <span className="detail-label">Email</span>
              <a href={`mailto:${data.email}`}>{data.email}</a>
            </div>
            <div className="detail-item">
              <span className="detail-label">Phone</span>
              <a href={`tel:${data.phone}`}>{data.phone}</a>
            </div>
            <div className="detail-item">
              <span className="detail-label">Location</span>
              <span>{data.location}</span>
            </div>
          </div>

          <div className="social-links">
            <a
              href={data.github}
              target="_blank"
              rel="noreferrer"
              className="social-btn"
              aria-label="GitHub"
            >
              <svg
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
            </a>
            <a
              href={data.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-btn"
              aria-label="LinkedIn"
            >
              <svg
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="contact-form-card glass-card">
          <h3>Send a message</h3>
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSending(true);
              setStatus(null);

              const form = e.target as HTMLFormElement;

              emailjs
                .sendForm(
                  "service_oux02dc",
                  "template_hb3g6bm",
                  form,
                  "WFi4-S0d52SSo0N4j",
                )
                .then(() => {
                  setSending(false);
                  setStatus("success");
                  form.reset();
                })
                .catch(() => {
                  setSending(false);
                  setStatus("error");
                });
            }}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                className="form-input"
                placeholder="Your name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                placeholder="your.email@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                className="form-textarea"
                rows={5}
                placeholder="Your message..."
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={sending}
            >
              {sending ? "Sending..." : "Send Message"}
              <svg
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576 6.636 10.07Zm6.787-8.201L1.591 6.602l4.339 2.76 7.494-7.493Z" />
              </svg>
            </button>
            {status === "success" && (
              <p style={{ color: "#4ade80", marginTop: "12px" }}>
                Message sent successfully. I’ll get back to you soon 🙂
              </p>
            )}

            {status === "error" && (
              <p style={{ color: "#f87171", marginTop: "12px" }}>
                Something went wrong. Please try again later.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
