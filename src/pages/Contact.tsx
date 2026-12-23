import { useState, FormEvent } from "react";
import { IconMail, IconBrandGithub, IconBrandLinkedin, IconSend } from "@tabler/icons-react";
import "./Contact.css";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      console.log("Form submitted:", formData);
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <header className="page-head">
        <p className="prompt">
          <span className="user">harrison@dev</span>:~$ cat contact.md
        </p>
        <h1>Get in touch</h1>
        <p className="page-lead">
          Have a question or want to work together? Feel free to reach out.
        </p>
      </header>

      <div className="contact-layout">
        <div className="contact-info">
          <a href="mailto:harrison.oest@gmail.com" className="contact-card">
            <span className="contact-icon"><IconMail size={18} stroke={1.5} /></span>
            <span className="contact-text">
              <span className="contact-label">Email</span>
              <span className="contact-value">harrison.oest@gmail.com</span>
            </span>
          </a>
          <a href="https://github.com/harrisonoest" target="_blank" rel="noopener noreferrer" className="contact-card">
            <span className="contact-icon"><IconBrandGithub size={18} stroke={1.5} /></span>
            <span className="contact-text">
              <span className="contact-label">GitHub</span>
              <span className="contact-value">github.com/harrisonoest</span>
            </span>
          </a>
          <a href="https://linkedin.com/in/harrisonoest" target="_blank" rel="noopener noreferrer" className="contact-card">
            <span className="contact-icon"><IconBrandLinkedin size={18} stroke={1.5} /></span>
            <span className="contact-text">
              <span className="contact-label">LinkedIn</span>
              <span className="contact-value">linkedin.com/in/harrisonoest</span>
            </span>
          </a>
        </div>

        <div className="contact-form-card">
          <h2>Send a message</h2>

          {submitted && (
            <div className="success-message" role="status">
              ✓ Thank you for your message. I'll get back to you as soon as possible.
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  autoComplete="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="What is this regarding?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Your message here..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="button button--primary contact-submit" disabled={submitting}>
              {submitting ? "$ sending..." : "$ send message"}
              {!submitting && <IconSend size={15} stroke={1.75} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
