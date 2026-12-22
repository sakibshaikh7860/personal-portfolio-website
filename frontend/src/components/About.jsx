import "./About.css";

export default function About() {
  return (
    <section className="about-section section-shell" id="about">
      <div className="section-heading">
        <span>GET TO KNOW ME</span>
        <h2>About <strong>Me</strong></h2>
        <p>A little more about my journey, interests and the work I enjoy doing.</p>
      </div>

      <div className="about-card">
        <div className="about-mark">
          <div className="code-window">
            <img
              src="/images/profilepic.png"
              alt="Sakib - Full Stack Developer and AWS DevOps Engineer"
              className="developer-image-card"
            />
          </div>
        </div>
        <div>
          <h3>Full Stack Developer &amp; AWS DevOps Engineer</h3>
          <p>
            I'm an aspiring developer focused on creating responsive web
            experiences and learning how to build, deploy and maintain
            applications in the cloud. My learning combines frontend and
            backend development with practical AWS and DevOps projects.
          </p>
          <p>
            I enjoy exploring new tools, improving my problem-solving skills
            and turning ideas into useful digital solutions. I'm currently
            building my technical foundation through hands-on projects.
          </p>
          <div className="about-tags">
            <span>Web Development</span>
            <span>AWS Cloud</span>
            <span>DevOps</span>
            <span>Continuous Learning</span>
          </div>
        </div>
      </div>
    </section>
  );
}
