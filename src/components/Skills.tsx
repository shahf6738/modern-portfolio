import data from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="section animate-in">
      <h2 className="section-title">Skills & Technologies</h2>

      {data.skills.map((group, groupIndex) => (
        <div key={group.category} style={{ marginBottom: "40px" }}>
          <h3 style={{ marginBottom: "16px", opacity: 0.9 }}>
            {group.category}
          </h3>

          <div className="bento-grid">
            {group.items.map((skill, index) => (
              <div
                key={skill.name}
                className="bento-item glass-card"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="skill-icon">
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    width={28}
                    height={28}
                  />
                </div>
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
