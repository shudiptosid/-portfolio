import profileImage from '../assets/own/own.jpg';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <span className="subtitle">Hi, my name is</span>
        <h1 className="name">Shudipto Gain.</h1>
        <h2 className="role">IoT & Embedded Systems Developer.</h2>
        <p className="description">
          I build end-to-end hardware–software solutions with <strong>ESP32/ESP8266</strong>, sensors, and cloud dashboards.
          Experienced in firmware development, rapid prototyping, and deploying lightweight <strong>Edge AI models</strong>.
          Passionately solving real-world problems through intelligent sensing and robust system design.
        </p>
        <div className="cta-container">
          <a href="#projects" className="cta-button primary">View Projects</a>
          <a href="#contact" className="cta-button secondary">Contact Me</a>
        </div>
      </div>

      {/* Profile Image with Special Effects */}
      <div className="hero-image-wrapper">
        {/* Floating Particles */}
        <div className="particle p1"></div>
        <div className="particle p2"></div>
        <div className="particle p3"></div>
        <div className="particle p4"></div>
        <div className="particle p5"></div>
        <div className="particle p6"></div>

        {/* Aurora Glow Background */}
        <div className="aurora-glow"></div>

        {/* Hexagon Frame */}
        <div className="hex-frame">
          <div className="hex-border"></div>
          <div className="image-container">
            <img src={profileImage} alt="Shudipto Gain" className="profile-image" />
          </div>
          <div className="scan-line"></div>
        </div>

        {/* Corner Accents */}
        <div className="corner-accent top-left"></div>
        <div className="corner-accent top-right"></div>
        <div className="corner-accent bottom-left"></div>
        <div className="corner-accent bottom-right"></div>

        {/* Status Indicator */}
        <div className="status-indicator">
          <span className="status-dot"></span>
          <span className="status-text">Available</span>
        </div>
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 var(--spacing-sm);
          max-width: 1200px;
          margin: 0 auto;
          gap: 4rem;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          flex: 1;
        }

        .subtitle {
          color: var(--accent-color);
          font-family: var(--font-mono);
          font-size: 1rem;
          margin-bottom: 1.5rem;
        }

        .name {
          font-size: clamp(40px, 8vw, 70px);
          font-weight: 800;
          color: var(--text-main);
          line-height: 1.1;
          margin-bottom: 1rem;
        }

        .role {
          font-size: clamp(24px, 5vw, 50px);
          font-weight: 700;
          color: var(--text-muted);
          line-height: 1.1;
          margin-bottom: 2rem;
        }

        .description {
          max-width: 550px;
          font-size: 1.05rem;
          color: var(--text-muted);
          margin-bottom: 2.5rem;
          line-height: 1.7;
        }

        .description strong {
          color: var(--text-main);
          font-weight: 600;
        }

        .cta-container {
          display: flex;
          gap: 1.5rem;
        }

        .cta-button {
          padding: 1rem 1.75rem;
          border-radius: 4px;
          font-family: var(--font-mono);
          font-size: 0.9rem;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .cta-button.primary {
          border: 1px solid var(--accent-color);
          color: var(--accent-color);
        }
        
        .cta-button.primary:hover {
          background: rgba(100, 255, 218, 0.1);
        }

        .cta-button.secondary {
          border: 1px solid var(--text-muted);
          color: var(--text-muted);
        }

        .cta-button.secondary:hover {
          border-color: var(--text-main);
          color: var(--text-main);
        }

        /* ===== SPECIAL PROFILE IMAGE EFFECTS ===== */
        .hero-image-wrapper {
          position: relative;
          width: 320px;
          height: 320px;
          flex-shrink: 0;
        }

        /* Aurora Glow */
        .aurora-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 350px;
          height: 350px;
          background: radial-gradient(
            ellipse at center,
            rgba(100, 255, 218, 0.15) 0%,
            rgba(0, 188, 212, 0.1) 30%,
            rgba(124, 77, 255, 0.05) 60%,
            transparent 70%
          );
          animation: auroraBreath 4s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes auroraBreath {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.6;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.15);
            opacity: 1;
          }
        }

        /* Hexagon Frame */
        .hex-frame {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 280px;
          height: 280px;
          z-index: 2;
        }

        .hex-border {
          position: absolute;
          top: -3px;
          left: -3px;
          right: -3px;
          bottom: -3px;
          border: 2px solid var(--accent-color);
          border-radius: 20px;
          opacity: 0.8;
          animation: borderPulse 3s ease-in-out infinite;
        }

        @keyframes borderPulse {
          0%, 100% {
            box-shadow: 0 0 20px rgba(100, 255, 218, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(100, 255, 218, 0.6), 0 0 60px rgba(100, 255, 218, 0.2);
          }
        }

        .image-container {
          width: 100%;
          height: 100%;
          border-radius: 18px;
          overflow: hidden;
          position: relative;
        }

        .profile-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: all 0.5s ease;
        }

        .hex-frame:hover .profile-image {
          transform: scale(1.05);
        }

        /* Scan Line Effect */
        .scan-line {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(90deg, transparent, var(--accent-color), transparent);
          animation: scanMove 3s ease-in-out infinite;
          opacity: 0.7;
          border-radius: 18px;
        }

        @keyframes scanMove {
          0%, 100% {
            top: 0;
            opacity: 0;
          }
          10% {
            opacity: 0.7;
          }
          90% {
            opacity: 0.7;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }

        /* Floating Particles */
        .particle {
          position: absolute;
          border-radius: 50%;
          background: var(--accent-color);
          opacity: 0.6;
          pointer-events: none;
        }

        .p1 {
          width: 8px;
          height: 8px;
          top: 10%;
          left: 5%;
          animation: float1 6s ease-in-out infinite;
        }

        .p2 {
          width: 6px;
          height: 6px;
          top: 20%;
          right: 10%;
          animation: float2 7s ease-in-out infinite;
          background: #00bcd4;
        }

        .p3 {
          width: 10px;
          height: 10px;
          bottom: 15%;
          left: 10%;
          animation: float3 5s ease-in-out infinite;
        }

        .p4 {
          width: 5px;
          height: 5px;
          bottom: 25%;
          right: 5%;
          animation: float1 8s ease-in-out infinite;
          background: #7c4dff;
        }

        .p5 {
          width: 7px;
          height: 7px;
          top: 50%;
          left: -5%;
          animation: float2 6s ease-in-out infinite;
        }

        .p6 {
          width: 4px;
          height: 4px;
          top: 60%;
          right: 0%;
          animation: float3 7s ease-in-out infinite;
          background: #00bcd4;
        }

        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.6; }
          50% { transform: translate(15px, -20px) scale(1.2); opacity: 1; }
        }

        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.6; }
          50% { transform: translate(-10px, 15px) scale(1.3); opacity: 1; }
        }

        @keyframes float3 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.6; }
          50% { transform: translate(20px, 10px) scale(1.1); opacity: 1; }
        }

        /* Corner Accents */
        .corner-accent {
          position: absolute;
          width: 30px;
          height: 30px;
          border: 2px solid var(--accent-color);
          opacity: 0.6;
          z-index: 3;
        }

        .top-left {
          top: 5%;
          left: 5%;
          border-right: none;
          border-bottom: none;
          animation: cornerPulse 2s ease-in-out infinite;
        }

        .top-right {
          top: 5%;
          right: 5%;
          border-left: none;
          border-bottom: none;
          animation: cornerPulse 2s ease-in-out infinite 0.5s;
        }

        .bottom-left {
          bottom: 5%;
          left: 5%;
          border-right: none;
          border-top: none;
          animation: cornerPulse 2s ease-in-out infinite 1s;
        }

        .bottom-right {
          bottom: 5%;
          right: 5%;
          border-left: none;
          border-top: none;
          animation: cornerPulse 2s ease-in-out infinite 1.5s;
        }

        @keyframes cornerPulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }

        /* Status Indicator */
        .status-indicator {
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 1rem;
          background: var(--surface-color);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          z-index: 5;
        }

        .status-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #00b341;
          animation: breatheGlow 2s ease-in-out infinite;
        }

        @keyframes breatheGlow {
          0%, 100% { 
            transform: scale(0.9);
            box-shadow: 0 0 4px #00b341;
          }
          50% { 
            transform: scale(1.1);
            box-shadow: 0 0 8px #00b341, 0 0 15px rgba(0, 179, 65, 0.5);
          }
        }

        .status-text {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--accent-color);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* Responsive */
        @media (max-width: 900px) {
          .hero-section {
            flex-direction: column-reverse;
            justify-content: center;
            text-align: center;
            padding-top: 6rem;
            gap: 3rem;
          }

          .hero-content {
            align-items: center;
          }

          .hero-image-wrapper {
            width: 260px;
            height: 260px;
          }

          .hex-frame {
            width: 220px;
            height: 220px;
          }

          .aurora-glow {
            width: 280px;
            height: 280px;
          }

          .cta-container {
            justify-content: center;
          }

          .corner-accent {
            width: 20px;
            height: 20px;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .hero-subtitle {
            font-size: 1.2rem;
          }

          .hero-section {
            padding-top: 5rem;
            gap: 2rem;
          }

          .hero-image-wrapper {
            width: 220px;
            height: 220px;
          }

          .hex-frame {
            width: 190px;
            height: 190px;
          }

          .aurora-glow {
            width: 240px;
            height: 240px;
          }

          .cta-button {
            padding: 0.8rem 1.5rem;
            font-size: 0.9rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
