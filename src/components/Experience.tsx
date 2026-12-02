import data from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section animate-in">
      <h2 className="section-title">Work Experience</h2>
      {data.experience.map((exp) => (
        <div key={exp.role} className="experience-card glass-card">
          <div className="experience-header">
            <div>
              <h3 className="experience-role">{exp.role}</h3>
              <p className="experience-company">
                {exp.company} · {exp.period}
              </p>
            </div>
            <div className="experience-badge">Full-time</div>
          </div>
          <ul className="experience-list">
            {exp.bullets.map((bullet, i) => (
              <li key={i}>{bullet}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
