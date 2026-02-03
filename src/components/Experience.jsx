const Experience = () => {
  return (
    <section id="experience" className="section experience-section">
      <h2 className="title">Experience & Education</h2>

      <div className="timeline">

        {/* Experience Item */}
        <div className="timeline-item">
          <div className="timeline-header">
            <h3>Founder & Lead Engineer</h3>
            <span className="timeline-date">Aug 2025 – Present</span>
          </div>
          <h4 className="timeline-org">Circuit Crafters</h4>
          <ul className="timeline-details">
            <li>Deliver end-to-end IoT and embedded solutions for academic and commercial clients.</li>
            <li>Design production-ready firmware for ESP32/ESP8266 and integrate sensors/actuators.</li>
            <li>Manage project lifecycle, stakeholder communication, and rapid prototyping.</li>
          </ul>
        </div>

        {/* Education Item */}
        <div className="timeline-item">
          <div className="timeline-header">
            <h3>B.Tech in Computer Science & Engineering</h3>
            <span className="timeline-date">Aug 2021 – Present</span>
          </div>
          <h4 className="timeline-org">Lovely Professional University, Punjab</h4>
        </div>

      </div>

      <style>{`
          .timeline {
            max-width: 800px;
            border-left: 2px solid var(--border-color);
            margin-left: 10px;
            padding-left: 30px;
          }
  
          .timeline-item {
            position: relative;
            margin-bottom: 3rem;
          }
  
          .timeline-item::before {
            content: '';
            position: absolute;
            left: -37px;
            top: 5px;
            width: 12px;
            height: 12px;
            background: var(--accent-color);
            border-radius: 50%;
            border: 2px solid var(--bg-color);
          }
  
          .timeline-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.5rem;
          }
          
          .timeline-header h3 {
              color: var(--text-main);
              font-size: 1.25rem;
              font-weight: 600;
          }
  
          .timeline-date {
            font-family: var(--font-mono);
            font-size: 0.9rem;
            color: var(--text-muted);
          }
  
          .timeline-org {
            color: var(--accent-color);
            font-family: var(--font-mono);
            font-size: 1rem;
            margin-bottom: 1rem;
            font-weight: 400;
          }
  
          .timeline-details {
            list-style: none;
          }
  
          .timeline-details li {
            position: relative;
            padding-left: 1.5rem;
            margin-bottom: 0.5rem;
            color: var(--text-muted);
            font-size: 1rem;
          }
  
          .timeline-details li::before {
            content: '▹';
            position: absolute;
            left: 0;
            color: var(--accent-color);
          }
          
          @media (max-width: 600px) {
              .timeline-header {
                  flex-direction: column;
                  align-items: flex-start;
                  gap: 0.5rem;
              }
          }

          @media (max-width: 480px) {
            .timeline {
              margin-left: 0;
              padding-left: 20px;
            }

            .timeline-item::before {
              left: -26px;
              width: 10px;
              height: 10px;
            }

            .timeline-header h3 {
              font-size: 1.1rem;
            }

            .timeline-org {
              font-size: 0.9rem;
            }

            .timeline-details li {
              font-size: 0.9rem;
              padding-left: 1rem;
            }
          }
        `}</style>
    </section>
  );
};

export default Experience;
