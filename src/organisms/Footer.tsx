import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner container">
        <div className="footer-copyright">
          © {new Date().getFullYear()} Harrison Oest
        </div>
        <div className="footer-links">
          <a
            href="https://github.com/harrisonoest"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="GitHub"
          >
            ~/github
          </a>
          <a
            href="https://linkedin.com/in/harrisonoest"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="LinkedIn"
          >
            ~/linkedin
          </a>
        </div>
      </div>
    </footer>
  );
}
