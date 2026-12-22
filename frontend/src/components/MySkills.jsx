import "./MySkills.css";

const skillGroups = [
  {
    title: "Frontend Development",
    subtitle: "Building responsive user interfaces",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
  },
  {
    title: "Backend Development",
    subtitle: "Server-side development and databases",
    skills: ["Node.js", "Express.js", "MongoDB", "MySQL", "REST API"],
  },
  {
    title: "AWS Cloud",
    subtitle: "Hands-on practice with AWS services",
    skills: ["EC2", "IAM", "S3", "RDS", "CloudWatch", "Lambda", "VPC"],
  },
  {
    title: "DevOps & Tools",
    subtitle: "Automation, containers and infrastructure",
    skills: ["Linux", "Git", "GitHub", "Docker", "GitHub Actions", "Terraform", "Jenkins", "CI/CD"],
  },
];

export default function MySkills() {
  return (
    <section className="skills-section section-shell" id="skills">
      <div className="section-heading">
        <span>WHAT I WORK WITH</span>
        <h2>My <strong>Skills</strong></h2>
        <p>Technologies and tools I use while learning and building practical projects.</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <article className="skill-card" key={group.title}>
            <span className="skill-number">0{index + 1}</span>
            <div className="skill-symbol">{["⌘", "⌨", "☁", "⚙"][index]}</div>
            <h3>{group.title}</h3>
            <p>{group.subtitle}</p>
            <div className="skill-tags">
              {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
