import "./Home.css";

export default function Home() {
  return (
    <section className="home-section" id="home">
      <div className="home-container">
        <div className="home-content">
          <span className="home-eyebrow"></span>
          <h1>
            Hello, I'm <span>Sakib Shaikh</span>
          </h1>
          <h2>Full Stack Developer &amp; AWS DevOps Engineer</h2>
          <p>
            I'm an aspiring Full Stack Developer and AWS DevOps Engineer with
            hands-on project experience in building web applications and working
            with cloud technologies. I work with React.js, Node.js, Express.js
            and MongoDB for full-stack development, along with AWS services,
            Docker, Jenkins and Terraform for cloud infrastructure and DevOps
            automation. I'm passionate about learning new technologies, solving
            problems and building efficient solutions.
          </p>
          <div className="home-actions">
            <a className="primary-button" href="#contact">
              Contact Me ↗
            </a>
            <a className="outline-button" href="/resume.pdf" download>
              Download Resume ↓
            </a>
          </div>
          <div className="home-socials">
            <a href="https://github.com/sakibshaikh7860" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/sakib-shaikh-devops/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div
          className="home-visual"
          aria-label="Developer illustration placeholder"
        >
          <div className="visual-glow" />
          <div className="code-window">
            <img
              src="/images/profilepic.png"
              alt="Sakib - Full Stack Developer and AWS DevOps Engineer"
              className="developer-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
