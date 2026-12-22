import "./Projects.css";

const projectsData = [
  {
    id: "01",
    title: "Personal Portfolio Website ",
    role: "Frontend Development",
    description: "A responsive personal portfolio website created to present my profile, education, technical skills and projects.",
    techStack: [
      ["React.js", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"],
      ["JavaScript", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"],
      ["HTML5", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"],
      ["CSS3", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"],
    ],
    features: [
      "Responsive portfolio layout with dark theme",
      "Reusable React functional components and props",
      "React Router setup and section navigation",
      "Dedicated About, Education and Skills sections",
      "Project showcase and contact form interface",
    ],
    github: "https://github.com/sakibshaikh7860/personal-portfolio-website",
    demo: "https://personal-portfolio-website-eosin-six.vercel.app/",
  },
  {
    id: "02",
    title: "Task Manager Application",
    role: "Full Stack Development",
    description: "Developed a full-stack task management application using React, Express, MongoDB, Axios, and RESTful APIs for CRUD operations.",
    techStack: [
      ["React.js", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"],
      ["Node.js", "https://img.icons8.com/fluency/48/node-js.png"],
      ["MongoDB", "https://img.icons8.com/external-tal-revivo-color-tal-revivo/48/external-mongodb-a-cross-platform-document-oriented-database-program-logo-color-tal-revivo.png"],
      ["Express.js", "https://img.icons8.com/offices/60/express-js.png"],
    ],
    features: [
      "Full-stack CRUD application using MongoDB and Express",
      "Designed RESTful APIs for task management",
      "Integrated frontend with backend APIs using Cors and Axios",
      "Integrate MongoDB for data storage",
      "Focused on clean backend architecture",
    ],
    github: "https://github.com/",
    demo: "#projects",
  },
];

export default function Projects() {
  return (
    <section className="projects-section section-shell" id="projects">
      <div className="section-heading">
        <span>MY WORK</span>
        <h2>My <strong>Projects</strong></h2>
        <p>A collection of projects that reflect my learning and practical development experience.</p>
      </div>

      <div className="projects-list">
        {projectsData.map((project, index) => (
          <article className={`project-card ${index % 2 ? "reverse" : ""}`} key={project.id}>
            <div className="project-tech">
              <h3>Tech Stack</h3>
              <div className="tech-icons">
                {project.techStack.map(([name, icon]) => (
                  <div className="tech-icon-box" key={name} title={name}>
                    <img src={icon} alt={name} loading="lazy" />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="project-info">
              <span className="project-number">{project.id}</span>
              <span className="project-label">PROJECT</span>
              <h3>{project.title}</h3>
              <p className="project-role">Role: {project.role}</p>
              <p className="project-description">{project.description}</p>
              <h4>Key Features</h4>
              <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                <a href={project.demo}>Live Demo ↗</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
