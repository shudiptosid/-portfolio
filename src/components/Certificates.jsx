const Certificates = () => {
  const certificates = [
    {
      name: "Introduction to Hardware and Operating Systems",
      issuer: "IBM",
      date: "2025",
      icon: "🖥️",
      color: "#0066CC"
    },
    {
      name: "The Arduino Platform and C Programming",
      issuer: "Coursera",
      date: "2024",
      icon: "🔧",
      color: "#0056D2"
    },
    {
      name: "Object-Oriented Data Structures in C++",
      issuer: "Coursera",
      date: "2022",
      icon: "📊",
      color: "#0056D2"
    },
    {
      name: "The Bits and Bytes of Computer Networking",
      issuer: "Google",
      date: "2025",
      icon: "🌐",
      color: "#4285F4"
    }
  ];

  return (
    <section id="certificates" className="section certificates-section">
      <h2 className="title">Certifications</h2>
      <p className="cert-subtitle">Professional achievements & credentials</p>

      <div className="cert-infographic">
        {/* Stats Summary */}
        <div className="cert-stats">
          <div className="stat-item">
            <span className="stat-number">{certificates.length}</span>
            <span className="stat-label">Certificates</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">3</span>
            <span className="stat-label">Platforms</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">2022-25</span>
            <span className="stat-label">Timeline</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="cert-timeline">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="timeline-item"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Timeline line and dot */}
              <div className="timeline-marker">
                <div className="timeline-dot" style={{ background: cert.color }}>
                  <span className="timeline-icon">{cert.icon}</span>
                </div>
                {index !== certificates.length - 1 && (
                  <div className="timeline-line"></div>
                )}
              </div>

              {/* Certificate Card */}
              <div className="cert-card">
                <div className="cert-badge" style={{ borderColor: cert.color }}>
                  <div className="badge-shine"></div>
                  <span className="badge-year">{cert.date}</span>
                </div>

                <div className="cert-content">
                  <h3 className="cert-name">{cert.name}</h3>
                  <div className="cert-issuer-tag" style={{ background: `${cert.color}20`, borderColor: cert.color }}>
                    <span className="issuer-dot" style={{ background: cert.color }}></span>
                    {cert.issuer}
                  </div>
                </div>

                <div className="cert-verified">
                  <svg viewBox="0 0 24 24" className="verified-icon">
                    <path fill="currentColor" d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                  </svg>
                  <span>Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .certificates-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 4rem 2rem;
        }

        .cert-subtitle {
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.9rem;
          margin-bottom: 3rem;
        }

        .cert-infographic {
          max-width: 900px;
          width: 100%;
        }

        /* Stats Section */
        .cert-stats {
          display: flex;
          justify-content: center;
          gap: 3rem;
          margin-bottom: 3rem;
          padding: 1.5rem 2rem;
          background: var(--surface-color);
          border-radius: 12px;
          border: 1px solid var(--border-color);
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: var(--accent-color);
          font-family: var(--font-mono);
        }

        .stat-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* Timeline */
        .cert-timeline {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .timeline-item {
          display: flex;
          gap: 1.5rem;
          animation: slideIn 0.6s ease-out forwards;
          opacity: 0;
          transform: translateX(-20px);
        }

        @keyframes slideIn {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .timeline-marker {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex-shrink: 0;
        }

        .timeline-dot {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 20px rgba(var(--accent-rgb, 100, 255, 218), 0.3);
          position: relative;
          z-index: 2;
        }

        .timeline-icon {
          font-size: 1.5rem;
        }

        .timeline-line {
          width: 2px;
          flex: 1;
          min-height: 30px;
          background: linear-gradient(180deg, var(--accent-color), var(--border-color));
        }

        /* Certificate Card */
        .cert-card {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem;
          background: var(--surface-color);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          margin-bottom: 1rem;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .cert-card:hover {
          transform: translateX(10px);
          border-color: var(--accent-color);
          box-shadow: 0 10px 40px rgba(var(--accent-rgb, 100, 255, 218), 0.15);
        }

        .cert-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, transparent 40%, rgba(var(--accent-rgb, 100, 255, 218), 0.03) 100%);
          pointer-events: none;
        }

        /* Badge */
        .cert-badge {
          width: 60px;
          height: 60px;
          border-radius: 8px;
          border: 2px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-color);
          position: relative;
          overflow: hidden;
          flex-shrink: 0;
        }

        .badge-shine {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent 30%,
            rgba(255, 255, 255, 0.1) 50%,
            transparent 70%
          );
          animation: badgeShine 3s ease-in-out infinite;
        }

        @keyframes badgeShine {
          0%, 100% {
            transform: translateX(-100%) rotate(45deg);
          }
          50% {
            transform: translateX(100%) rotate(45deg);
          }
        }

        .badge-year {
          font-family: var(--font-mono);
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--accent-color);
          position: relative;
          z-index: 1;
        }

        /* Content */
        .cert-content {
          flex: 1;
        }

        .cert-name {
          font-size: 1.1rem;
          color: var(--text-color);
          font-weight: 600;
          margin-bottom: 0.5rem;
          line-height: 1.4;
        }

        .cert-issuer-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-color);
          border: 1px solid;
        }

        .issuer-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        /* Verified Badge */
        .cert-verified {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          color: var(--accent-color);
          font-size: 0.7rem;
          font-family: var(--font-mono);
          opacity: 0.8;
        }

        .verified-icon {
          width: 24px;
          height: 24px;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.1);
            opacity: 1;
          }
        }

        /* Responsive */
        @media (max-width: 700px) {
          .cert-stats {
            gap: 1.5rem;
            padding: 1rem;
          }

          .stat-number {
            font-size: 1.5rem;
          }

          .cert-card {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
            padding: 1rem;
          }

          .cert-badge {
            width: 50px;
            height: 50px;
          }

          .timeline-dot {
            width: 40px;
            height: 40px;
          }

          .timeline-icon {
            font-size: 1.2rem;
          }

          .cert-verified {
            position: absolute;
            top: 1rem;
            right: 1rem;
          }
        }

        @media (max-width: 480px) {
          .certificates-section {
            padding: 4rem 0;
          }
          
          .cert-stats {
            flex-direction: column;
            gap: 1rem;
            align-items: center;
          }

          .stat-item {
            width: 100%;
            justify-content: center;
            border-right: none;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 1rem;
          }

          .stat-item:last-child {
            border-bottom: none;
            padding-bottom: 0;
          }

          .cert-timeline {
            margin-left: 0;
            padding-left: 0;
            border-left: none;
          }

          .timeline-item {
            padding-left: 0;
            margin-bottom: 2rem;
          }

          .timeline-dot {
            display: none;
          }

          .cert-card {
            margin-left: 0;
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default Certificates;
