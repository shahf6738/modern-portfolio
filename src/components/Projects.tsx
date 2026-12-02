import data from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="section animate-in">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        {data.projects.map((project, index) => (
          <div
            key={project.id}
            className="project-card glass-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="project-header">
              <svg
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M2 2.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1H3v10.5a.5.5 0 0 1-.5.5h-.5a.5.5 0 0 1-.5-.5v-11zm12 0a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0 0 1H13v10.5a.5.5 0 0 0 .5.5h.5a.5.5 0 0 0 .5-.5v-11z" />
                <path d="M5 4a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5A.5.5 0 0 1 5 4zm0 3a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5A.5.5 0 0 1 5 7z" />
              </svg>
              <h3 className="project-title">{project.title}</h3>
            </div>
            <p className="project-description">{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View on GitHub
              <svg
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z"
                />
                <path
                  fillRule="evenodd"
                  d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z"
                />
              </svg>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
