const Projects = () => {
  const projects = [
    {
      title: "Avalanche Detection System",
      description: "ESP32-based multi-sensor unit for early warning. Deployed lightweight Edge AI model using historical weather data for real-time prediction.",
      tech: ["ESP32", "Edge Impulse", "C++", "Sensors"],
      links: { github: "https://github.com/shudiptosid" },
      category: "AI/ML",
      icon: "🏔️",
      status: "Completed",
      year: "2024"
    },
    {
      title: "Greenhouse Ambience Control",
      description: "Closed-loop climate/irrigation control with Peltier-based dehumidifier. Streams real-time data to cloud dashboards.",
      tech: ["ESP32", "IoT", "Data Viz", "Automation"],
      links: { github: "https://github.com/shudiptosid" },
      category: "IoT",
      icon: "🌱",
      status: "Completed",
      year: "2024"
    },
    {
      title: "Flood Monitoring System",
      description: "Waterproof ultrasonic sensing with servo barriers and moisture-triggered flow control. Logs data to MySQL/Dashboard.",
      tech: ["ESP32", "Ultrasonic", "MySQL", "Servo"],
      links: { github: "https://github.com/shudiptosid" },
      category: "IoT",
      icon: "🌊",
      status: "Completed",
      year: "2023"
    },
    {
      title: "Circuit Crafters",
      description: "Founder & Lead Engineer. Platform for expert firmware & IoT development services, handling projects from concept to deployment.",
      tech: ["React.js", "Supabase", "IoT", "Consulting"],
      links: { site: "https://www.circuitcrafters.cc" },
      category: "Web",
      icon: "⚡",
      status: "Active",
      year: "2024"
    }
  ];

  const categories = [...new Set(projects.map(p => p.category))];
  const totalTech = [...new Set(projects.flatMap(p => p.tech))].length;

  return (
    <section id="projects" className="section projects-section">
      <h2 className="title">Selected Projects</h2>
      <p className="projects-subtitle">Engineering solutions that matter</p>

      {/* Stats Bar */}
      <div className="project-stats">
        <div className="stat-card">
          <div className="stat-icon">📁</div>
          <div className="stat-info">
            <span className="stat-value">{projects.length}</span>
            <span className="stat-label">Projects</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏷️</div>
          <div className="stat-info">
            <span className="stat-value">{categories.length}</span>
            <span className="stat-label">Categories</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔧</div>
          <div className="stat-info">
            <span className="stat-value">{totalTech}+</span>
            <span className="stat-label">Technologies</span>
          </div>
        </div>
      </div>

      {/* Project Cards */}
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div
            key={index}
            className="project-card"
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            {/* Card Header */}
            <div className="card-header">
              <div className="project-icon">{project.icon}</div>
              <div className="project-meta">
                <span className={`status-badge ${project.status.toLowerCase()}`}>
                  <span className="status-dot"></span>
                  {project.status}
                </span>
                <span className="project-year">{project.year}</span>
              </div>
            </div>

            {/* Category Tag */}
            <div className="category-tag">{project.category}</div>

            {/* Content */}
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>

            {/* Tech Stack */}
            <div className="tech-stack">
              {project.tech.map((tech, idx) => (
                <span
                  key={idx}
                  className="tech-tag"
                  style={{ animationDelay: `${(index * 0.15) + (idx * 0.05)}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="project-links">
              {project.links.github && (
                <a href={project.links.github} className="project-link" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                  <span>Source Code</span>
                </a>
              )}
              {project.links.site && (
                <a href={project.links.site} className="project-link live" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  </svg>
                  <span>Live Site</span>
                </a>
              )}
            </div>

            {/* Decorative glow */}
            <div className="card-glow"></div>
          </div>
        ))}
      </div>

      <style>{`
        .projects-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 4rem 2rem;
        }

        .projects-subtitle {
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.9rem;
          margin-bottom: 2.5rem;
        }

        /* Stats Bar */
        .project-stats {
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          background: var(--surface-color);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          border-color: var(--accent-color);
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(var(--accent-rgb, 100, 255, 218), 0.1);
        }

        .stat-icon {
          font-size: 1.5rem;
        }

        .stat-info {
          display: flex;
          flex-direction: column;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--accent-color);
          font-family: var(--font-mono);
          line-height: 1;
        }

        .stat-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Projects Grid */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 1.5rem;
          width: 100%;
          max-width: 1200px;
        }

        .project-card {
          background: var(--surface-color);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 1.75rem;
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
          transform: translateY(30px);
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .project-card:hover {
          transform: translateY(-10px);
          border-color: var(--accent-color);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
        }

        .project-card:hover .card-glow {
          opacity: 1;
        }

        .card-glow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--accent-color), transparent);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        /* Card Header */
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .project-icon {
          width: 50px;
          height: 50px;
          background: rgba(var(--accent-rgb, 100, 255, 218), 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }

        .project-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.5rem;
        }

        .status-badge {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.7rem;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .status-badge.completed {
          background: rgba(100, 255, 218, 0.1);
          color: var(--accent-color);
        }

        .status-badge.active {
          background: rgba(255, 200, 100, 0.1);
          color: #ffc864;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: currentColor;
          animation: blink 2s ease-in-out infinite;
        }

        .status-badge.active .status-dot {
          animation: activePulse 1s ease-in-out infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        @keyframes activePulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.6; }
        }

        .project-year {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Category Tag */
        .category-tag {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          background: linear-gradient(135deg, rgba(var(--accent-rgb, 100, 255, 218), 0.2), rgba(var(--accent-rgb, 100, 255, 218), 0.05));
          border: 1px solid rgba(var(--accent-rgb, 100, 255, 218), 0.3);
          border-radius: 6px;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--accent-color);
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* Content */
        .project-title {
          font-size: 1.25rem;
          color: var(--text-color);
          font-weight: 700;
          margin-bottom: 0.75rem;
          transition: color 0.3s ease;
        }

        .project-card:hover .project-title {
          color: var(--accent-color);
        }

        .project-description {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 1.25rem;
        }

        /* Tech Stack */
        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .tech-tag {
          padding: 0.3rem 0.6rem;
          background: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: 4px;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--text-muted);
          transition: all 0.3s ease;
          animation: fadeIn 0.4s ease-out forwards;
          opacity: 0;
        }

        @keyframes fadeIn {
          to { opacity: 1; }
        }

        .project-card:hover .tech-tag {
          border-color: var(--accent-color);
          color: var(--accent-color);
        }

        /* Links */
        .project-links {
          display: flex;
          gap: 1rem;
        }

        .project-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: transparent;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.75rem;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .project-link svg {
          width: 16px;
          height: 16px;
        }

        .project-link:hover {
          border-color: var(--accent-color);
          color: var(--accent-color);
          background: rgba(var(--accent-rgb, 100, 255, 218), 0.05);
        }

        .project-link.live {
          border-color: var(--accent-color);
          color: var(--accent-color);
        }

        .project-link.live:hover {
          background: var(--accent-color);
          color: var(--bg-color);
        }

        /* Responsive */
        @media (max-width: 700px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }

          .project-stats {
            gap: 1rem;
            flex-wrap: wrap;
            justify-content: center;
          }

          .stat-card {
            padding: 0.75rem 1rem;
            min-width: 140px;
          }
        }

        @media (max-width: 480px) {
          .projects-section {
            padding: 4rem 1rem;
          }

          .project-stats {
            flex-direction: column;
            width: 100%;
            gap: 0.8rem;
          }

          .stat-card {
            width: 100%;
            justify-content: center;
          }

          .card-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.8rem;
          }

          .project-meta {
            width: 100%;
            justify-content: space-between;
          }

          .project-links {
            flex-direction: column;
            width: 100%;
          }

          .project-link {
            justify-content: center;
            width: 100%;
          }

          .tech-stack {
            gap: 0.4rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
