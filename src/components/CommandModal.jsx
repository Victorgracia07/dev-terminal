
const icons = {
  about: (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.5 20c.8-4 3.2-6 7.5-6s6.7 2 7.5 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  skills: (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="m13.5 2.5-9 11h6l-1 8 10-12h-6l.5-7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  ),
  projects: (
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 9h8M8 13h5M8 17h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  contact: (
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.7" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const content = {
  about: {
    label: "PERSONAL PROFILE",
    title: "About Me",
    subtitle: "Hello, I'm Victor Francisco Gracia.",
    description:
      "I'm a Computer Science Engineering student and aspiring Full-Stack Developer passionate about technology, problem-solving and building digital solutions that make people's lives easier. I enjoy learning new technologies, exploring creative ideas and turning concepts into functional applications.",
    details: [
      ["Education", "Computer Science Engineering"],
      ["University", "Rayat Bahra University"],
      ["Location", "India"],
      ["Focus", "Full-Stack Development"],
      ["Currently learning", "Modern Web Technologies"],
      ["Mindset", "Always learning and improving"],
    ],
  },

  projects: {
    label: "MY WORK",
    title: "Featured Projects",
    subtitle: "Ideas transformed into digital solutions.",
    description:
      "A selection of projects where I explore technology, build useful features and improve my development skills.",
    details: [
      ["01", "Kinkita Store Management System"],
      ["02", "DEV TERMINAL"],
      ["Status", "More projects coming soon"],
    ],
  },

  contact: {
    label: "LET'S CONNECT",
    title: "Contact Me",
    subtitle: "Let's build something meaningful.",
    description:
      "I'm open to learning opportunities, collaborations and interesting technology projects.",
    details: [
      ["GitHub", "github.com/Victorgracia07"],
      ["LinkedIn", "victor-francisco-gracia"],
    ],
  },
};

const technologies = [
  {
    name: "React",
    category: "Frontend",
    description: "Building modern user interfaces.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "JavaScript",
    category: "Programming",
    description: "Creating interactive applications.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "Python",
    category: "Programming",
    description: "Learning and building solutions.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Java",
    category: "Programming",
    description: "Object-oriented programming.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  {
    name: "HTML5",
    category: "Frontend",
    description: "Structuring web applications.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    category: "Frontend",
    description: "Designing responsive interfaces.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "Git",
    category: "Tools",
    description: "Managing code versions.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    name: "GitHub",
    category: "Tools",
    description: "Managing and sharing projects.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
];

function CommandModal({ type, theme, onClose }) {
  const isDark = theme === "dark";
  const data = content[type];

  if (type !== "skills" && !data) return null;

  const label = type === "skills" ? "TECHNICAL PROFILE" : data.label;
  const title = type === "skills" ? "My Skills" : data.title;
  const subtitle =
    type === "skills"
      ? "Technologies I work with."
      : data.subtitle;

  const description =
    type === "skills"
      ? "I enjoy building modern applications, solving problems and continuously improving my technical skills."
      : data.description;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <section
        className={`command-modal ${
          type === "skills" ? "skills-modal" : ""
        } ${isDark ? "theme-dark" : ""}`}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <header className="modal-header">
          <div className="modal-brand">
            <span className="modal-brand-mark">D</span>

            <div>
              <span className="modal-brand-name">DEV TERMINAL</span>
              <span className="modal-brand-subtitle">
                PERSONAL SPACE
              </span>
            </div>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </header>

        <div className="modal-content">
          <div className="modal-section-label">
            <span className="modal-label-dot" />
            {label}
          </div>

          {type === "about" && (
            <div className="about-profile">
              <div className="about-avatar">VG</div>

              <div className="about-profile-info">
                <strong>Victor Francisco Gracia</strong>
                <span>Computer Science Engineering Student</span>

                <span className="about-availability">
                  <span></span>
                  Open to learning and collaboration
                </span>
              </div>
            </div>
          )}

          <h2 id="modal-title">{title}</h2>
          <h3>{subtitle}</h3>
          <p className="modal-description">{description}</p>

          {type === "skills" ? (
            <div className="skills-grid">
              {technologies.map((tech) => (
                <article className="skill-card" key={tech.name}>
                  <div className="skill-logo">
                    <img
                      src={tech.logo}
                      alt={`${tech.name} logo`}
                    />
                  </div>

                  <div className="skill-info">
                    <span>{tech.category}</span>
                    <strong>{tech.name}</strong>
                    <p>{tech.description}</p>
                  </div>

                  <span className="skill-indicator" />
                </article>
              ))}
            </div>
          ) : (
            <>
              <div className="modal-divider" />

              <div className="modal-details">
                {data.details.map(([itemLabel, value], index) => (
                  <div className="detail-item" key={itemLabel}>
                    <div className="detail-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="detail-information">
                      <span>{itemLabel}</span>
                      <strong>{value}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="modal-bottom-note">
            <span className="modal-bottom-dot" />
            Always learning. Always building.
          </div>
        </div>

        <footer className="modal-footer">
          <span>
            DEV TERMINAL <span>/</span> {type.toUpperCase()}
          </span>

          <button className="modal-done" onClick={onClose}>
            Close window <span>→</span>
          </button>
        </footer>
      </section>
    </div>
  );
}

export default CommandModal;
