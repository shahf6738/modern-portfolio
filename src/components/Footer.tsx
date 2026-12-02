import data from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        Designed & Built by <span className="gradient-text">{data.name}</span>
      </p>
      <p className="footer-links">
        <a href={data.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <span className="separator">·</span>
        <a href={data.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </p>
    </footer>
  );
}
