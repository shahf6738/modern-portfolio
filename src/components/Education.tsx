import data from "../data/portfolio";

export default function Education() {
  return (
    <section className="section animate-in">
      <div className="dual-column">
        <div>
          <h2 className="section-title">Education</h2>
          <div className="education-grid">
            {data.education.map((edu) => (
              <div key={edu.school} className="education-card glass-card">
                <h4>{edu.degree}</h4>
                <p className="edu-meta">
                  {edu.school} · {edu.year}
                </p>
                {/* <span className="edu-grade">{edu.extra}</span> */}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="section-title">Certifications</h2>
          <div className="cert-grid">
            {data.certifications.map((cert) => (
              <div key={cert.link} className="cert-card glass-card">
                <svg
                  width="20"
                  height="20"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M8.211 2.047a.5.5 0 0 0-.422 0l-7.5 3.5a.5.5 0 0 0 .025.917l7.5 3a.5.5 0 0 0 .372 0L14 7.14V13a1 1 0 0 0-1 1v2h3v-2a1 1 0 0 0-1-1V6.739l.686-.275a.5.5 0 0 0 .025-.917l-7.5-3.5Z" />
                  <path d="M4.176 9.032a.5.5 0 0 0-.656.327l-.5 1.7a.5.5 0 0 0 .294.605l4.5 1.8a.5.5 0 0 0 .372 0l4.5-1.8a.5.5 0 0 0 .294-.605l-.5-1.7a.5.5 0 0 0-.656-.327L8 10.466 4.176 9.032Z" />
                </svg>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {cert.title} — {cert.issuer}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
