import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <section className="auth-section">
      <div className="container">
        <div className="auth-card">
          <div className="auth-header">
            <h1 className="auth-title">Contact Us</h1>
            <p className="auth-subtitle">
              Have a question about a course? Send us a message.
            </p>
          </div>

          {sent ? (
            <div className="success-box">
              <div className="success-icon">
                <CheckCircle size={28} />
              </div>
              <h3>Message Sent!</h3>
              <p>
                Thank you for reaching out. Our team will get back to you soon.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSent(false)}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="form-input form-textarea"
                  placeholder="Write your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-full">
                <Send size={18} />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
