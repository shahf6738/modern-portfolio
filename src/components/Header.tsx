import data from "../data/portfolio";

type Props = { activeSection: string };

export default function Header({ activeSection }: Props) {
  return (
    <header className="header glass-card">
      <div className="header-left">
        <h1 className="gradient-text">{data.name}</h1>
        <p className="subtitle">Software Engineer</p>
      </div>
      <nav className="nav">
        <a href="#about" className={activeSection === "about" ? "active" : ""}>
          About
        </a>
        <a
          href="#experience"
          className={activeSection === "experience" ? "active" : ""}
        >
          Experience
        </a>
        <a
          href="#projects"
          className={activeSection === "projects" ? "active" : ""}
        >
          Projects
        </a>
        <a
          href="#contact"
          className={activeSection === "contact" ? "active" : ""}
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
