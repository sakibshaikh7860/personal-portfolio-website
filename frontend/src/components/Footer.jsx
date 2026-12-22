import "./Footer.css";

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-about">
            <a href="#home" className="footer-logo">SAKIB<span>.</span></a>
            <p>
              Aspiring Full Stack Developer and AWS DevOps Engineer passionate
              about building modern web applications and cloud solutions.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-social">
            <h3>Connect With Me</h3>
            <a href="https://github.com/sakibshaikh7860" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/sakib-shaikh-devops/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="mailto:your-sakibshaikh0785@gmail.com">Email ↗</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} <span>Sakib Shaikh</span>. All Rights Reserved.</p>
          <p>Designed &amp; Developed with 💜 using React.js</p>
          <button className="back-to-top" onClick={handleBackToTop} aria-label="Back to top">↑</button>
        </div>
      </div>
    </footer>
  );
}
