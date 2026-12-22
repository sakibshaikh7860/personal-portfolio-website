import "./Education.css";

const education = [
  {
    title: "SSC",
    institution: "A.E.S. Bhingar High School, Bhingar",
    authorityLabel: "Board",
    authority: "MSBSHSE",
    year: "2020",
    result: "76%",
  },
  {
    title: "HSC",
    institution: "A.T.U. Chand Sultana Junior College",
    authorityLabel: "Board",
    authority: "MSBSHSE",
    year: "2023",
    result: "56%",
  },
  {
    title: "BBA CA",
    institution: "A.E.S. Bhingar High School, Bhingar",
    authorityLabel: "University",
    authority: "SPPU",
    year: "2026",
    result: "76%",
  },
];

export default function Education() {
  return (
    <section className="education-section section-shell" id="education">
      <div className="section-heading">
        <span>MY ACADEMIC JOURNEY</span>
        <h2>My <strong>Education</strong></h2>
        <p>My academic background and educational milestones.</p>
      </div>

      <div className="education-grid">
        {education.map((item, index) => (
          <article className="education-card" key={item.title}>
            <span className="education-index">0{index + 1}</span>
            <div className="education-icon">✦</div>
            <h3>{item.title}</h3>
            <p><b>College:</b> {item.institution}</p>
            <p><b>{item.authorityLabel}:</b> {item.authority}</p>
            <p><b>Year:</b> {item.year}</p>
            <p><b>Percentage:</b> {item.result}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
