import React, { useEffect, useRef } from 'react';

// Import logos
import arduinoLogo from '../assets/logo/arduino.png';
import cssLogo from '../assets/logo/css.png';
import esp32Logo from '../assets/logo/esp32.png';
import gitLogo from '../assets/logo/git.png';
import htmlLogo from '../assets/logo/html.png';
import javaLogo from '../assets/logo/java (1).png';
import mysqlLogo from '../assets/logo/mysql.png';
import vscodeLogo from '../assets/logo/vscode.png';
import reactLogo from '../assets/react.svg';
import cppLogo from '../assets/logo/c++.png';
import cLogo from '../assets/logo/c.png';
import pythonLogo from '../assets/logo/python.png';
import fusion360Logo from '../assets/logo/fusion 360.png';
import kicadLogo from '../assets/logo/kicad.png';
import nodemcuLogo from '../assets/logo/nodeMCU.png';
import raspberryLogo from '../assets/logo/raspberry pi.png';
import vercelLogo from '../assets/logo/vercel.png';
import javascriptLogo from '../assets/logo/javascript.png';
import edgeImpulseLogo from '../assets/logo/edge empulse.png';

const skillsData = [
  { name: "C++", logo: cppLogo, percentage: 85 },
  { name: "C", logo: cLogo, percentage: 80 },
  { name: "Python", logo: pythonLogo, percentage: 75 },
  { name: "JavaScript", logo: javascriptLogo, percentage: 67 },
  { name: "Java", logo: javaLogo, percentage: 58 },
  { name: "ESP32", logo: esp32Logo, percentage: 90 },
  { name: "Arduino", logo: arduinoLogo, percentage: 95 },
  { name: "NodeMCU", logo: nodemcuLogo, percentage: 85 },
  { name: "Raspberry Pi", logo: raspberryLogo, percentage: 30 },
  { name: "React", logo: reactLogo, percentage: 75 },
  { name: "HTML", logo: htmlLogo, percentage: 72 },
  { name: "CSS", logo: cssLogo, percentage: 85 },
  { name: "MySQL", logo: mysqlLogo, percentage: 70 },
  { name: "Git", logo: gitLogo, percentage: 80 },
  { name: "VS Code", logo: vscodeLogo, percentage: 95 },
  { name: "Fusion 360", logo: fusion360Logo, percentage: 60 },
  { name: "KiCAD", logo: kicadLogo, percentage: 65, darkLogo: true },
  { name: "Vercel", logo: vercelLogo, percentage: 65, darkLogo: true },
  { name: "Edge Impulse", logo: edgeImpulseLogo, percentage: 70, darkLogo: true },
];

const Skills = () => {
  const globeRef = useRef(null);
  const nodesRef = useRef([]);
  const animationRef = useRef(null);
  const total = skillsData.length;
  const radius = 140;

  useEffect(() => {
    let angleX = 0;
    let angleY = 0;
    let isPaused = false;

    const animate = () => {
      if (!isPaused) {
        angleY += 0.004;
        angleX = Math.sin(Date.now() * 0.0003) * 0.15;
      }

      nodesRef.current.forEach((node, i) => {
        if (!node) return;

        const phi = Math.acos(1 - 2 * (i + 0.5) / total);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;

        let x = Math.sin(phi) * Math.cos(theta) * radius;
        let y = Math.cos(phi) * radius;
        let z = Math.sin(phi) * Math.sin(theta) * radius;

        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const newX = x * cosY - z * sinY;
        const newZ = x * sinY + z * cosY;
        x = newX;
        z = newZ;

        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        const newY = y * cosX - z * sinX;
        const newZ2 = y * sinX + z * cosX;
        y = newY;
        z = newZ2;

        const scale = (z + radius) / (2 * radius) * 0.5 + 0.5;
        const opacity = (z + radius) / (2 * radius) * 0.6 + 0.4;
        const zIndex = Math.round(z + radius);

        node.style.transform = `translate3d(${x}px, ${y}px, 0px) scale(${scale})`;
        node.style.opacity = opacity;
        node.style.zIndex = zIndex;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    const globe = globeRef.current;
    const handleMouseEnter = () => { isPaused = true; };
    const handleMouseLeave = () => { isPaused = false; };

    globe?.addEventListener('mouseenter', handleMouseEnter);
    globe?.addEventListener('mouseleave', handleMouseLeave);
    animate();

    return () => {
      cancelAnimationFrame(animationRef.current);
      globe?.removeEventListener('mouseenter', handleMouseEnter);
      globe?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [total, radius]);

  return (
    <section id="skills" className="skills-section">
      <h2 className="title">Technical Expertise</h2>
      <p className="skills-subtitle">Skills & Proficiency</p>

      <div className="skills-container">
        {/* Left: 3D Globe */}
        <div className="globe-wrapper">
          <div className="globe" ref={globeRef}>
            {/* Enhanced Circuit Network Core */}
            <div className="circuit-core">
              {/* Main Circuit Lines */}
              <div className="circuit-line v-line"></div>
              <div className="circuit-line h-line"></div>
              <div className="circuit-line d-line1"></div>
              <div className="circuit-line d-line2"></div>

              {/* Secondary Lines */}
              <div className="circuit-line v-line2"></div>
              <div className="circuit-line h-line2"></div>

              {/* Hexagonal Center Hub */}
              <div className="hex-hub">
                <div className="hex-inner-glow"></div>
              </div>

              {/* Cardinal Nodes */}
              <div className="node n-top"></div>
              <div className="node n-bottom"></div>
              <div className="node n-left"></div>
              <div className="node n-right"></div>

              {/* Diagonal Nodes */}
              <div className="node n-tl"></div>
              <div className="node n-tr"></div>
              <div className="node n-bl"></div>
              <div className="node n-br"></div>

              {/* Energy Pulses */}
              <div className="energy-pulse ep-v1"></div>
              <div className="energy-pulse ep-v2"></div>
              <div className="energy-pulse ep-h1"></div>
              <div className="energy-pulse ep-h2"></div>
              <div className="energy-pulse ep-d1"></div>
              <div className="energy-pulse ep-d2"></div>

              {/* Connection Points */}
              <div className="connect-point cp1"></div>
              <div className="connect-point cp2"></div>
              <div className="connect-point cp3"></div>
              <div className="connect-point cp4"></div>
            </div>
            {skillsData.map((skill, i) => (
              <div
                key={skill.name}
                className={`skill-node ${skill.darkLogo ? 'dark-logo' : ''}`}
                ref={(el) => (nodesRef.current[i] = el)}
                title={skill.name}
              >
                {skill.logo ? (
                  <img src={skill.logo} alt={skill.name} className="skill-logo" />
                ) : (
                  <span>{skill.abbr}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Progress Bars */}
        <div className="skills-bars">
          {skillsData.map((skill, i) => (
            <div key={skill.name} className="skill-bar-item">
              <div className="skill-bar-header">
                <div className="skill-bar-name">
                  {skill.logo && (
                    <img
                      src={skill.logo}
                      alt=""
                      className={`skill-bar-icon ${skill.darkLogo ? 'dark-logo' : ''}`}
                    />
                  )}
                  <span>{skill.name}</span>
                </div>
                <span className="skill-bar-percent">{skill.percentage}%</span>
              </div>
              <div className="skill-bar-track">
                <div
                  className="skill-bar-fill"
                  style={{
                    width: `${skill.percentage}%`,
                    animationDelay: `${i * 0.1}s`
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 2rem;
        }

        .skills-subtitle {
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.9rem;
          margin-bottom: 3rem;
        }

        .skills-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4rem;
          width: 100%;
          max-width: 1200px;
        }

        /* Globe Styles */
        .globe-wrapper {
          width: 380px;
          height: 380px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          flex-shrink: 0;
        }

        .globe {
          width: 100%;
          height: 100%;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* === ENHANCED CIRCUIT NETWORK CORE === */
        .circuit-core {
          position: absolute;
          width: 160px;
          height: 160px;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          z-index: 1;
        }

        /* Main Circuit Lines */
        .circuit-line {
          position: absolute;
          background: linear-gradient(
            to bottom,
            transparent,
            rgba(var(--accent-rgb, 100, 255, 218), 0.4),
            rgba(var(--accent-rgb, 100, 255, 218), 0.6),
            rgba(var(--accent-rgb, 100, 255, 218), 0.4),
            transparent
          );
        }

        .v-line {
          width: 2px;
          height: 100%;
          left: 50%;
          transform: translateX(-50%);
        }

        .h-line {
          height: 2px;
          width: 100%;
          top: 50%;
          transform: translateY(-50%);
          background: linear-gradient(
            to right,
            transparent,
            rgba(var(--accent-rgb, 100, 255, 218), 0.4),
            rgba(var(--accent-rgb, 100, 255, 218), 0.6),
            rgba(var(--accent-rgb, 100, 255, 218), 0.4),
            transparent
          );
        }

        .d-line1 {
          width: 2px;
          height: 150%;
          transform: rotate(45deg);
        }

        .d-line2 {
          width: 2px;
          height: 150%;
          transform: rotate(-45deg);
        }

        /* Secondary Lines */
        .v-line2 {
          width: 1px;
          height: 70%;
          left: 30%;
          opacity: 0.5;
        }

        .h-line2 {
          width: 70%;
          height: 1px;
          top: 30%;
          opacity: 0.5;
          background: linear-gradient(
            to right,
            transparent,
            rgba(var(--accent-rgb, 100, 255, 218), 0.3),
            transparent
          );
        }

        /* Hexagonal Center Hub */
        .hex-hub {
          position: absolute;
          width: 40px;
          height: 40px;
          background: rgba(var(--accent-rgb, 100, 255, 218), 0.1);
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          border: 2px solid var(--accent-color);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: hexHubPulse 2s ease-in-out infinite;
          z-index: 5;
        }

        .hex-inner-glow {
          width: 20px;
          height: 20px;
          background: var(--accent-color);
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          animation: innerGlow 1.5s ease-in-out infinite;
        }

        @keyframes hexHubPulse {
          0%, 100% {
            box-shadow: 0 0 15px rgba(var(--accent-rgb, 100, 255, 218), 0.3);
          }
          50% {
            box-shadow: 
              0 0 25px rgba(var(--accent-rgb, 100, 255, 218), 0.5),
              0 0 40px rgba(var(--accent-rgb, 100, 255, 218), 0.3);
          }
        }

        @keyframes innerGlow {
          0%, 100% {
            opacity: 0.7;
            transform: scale(0.9);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
          }
        }

        /* Junction Nodes */
        .node {
          position: absolute;
          width: 10px;
          height: 10px;
          background: var(--accent-color);
          border-radius: 50%;
          animation: nodePulse 2s ease-in-out infinite;
        }

        /* Cardinal Nodes */
        .n-top { top: 0; left: 50%; transform: translateX(-50%); animation-delay: 0s; }
        .n-bottom { bottom: 0; left: 50%; transform: translateX(-50%); animation-delay: 0.5s; }
        .n-left { left: 0; top: 50%; transform: translateY(-50%); animation-delay: 0.25s; }
        .n-right { right: 0; top: 50%; transform: translateY(-50%); animation-delay: 0.75s; }

        /* Diagonal Nodes */
        .n-tl { top: 15%; left: 15%; animation-delay: 0.1s; }
        .n-tr { top: 15%; right: 15%; animation-delay: 0.35s; }
        .n-bl { bottom: 15%; left: 15%; animation-delay: 0.6s; }
        .n-br { bottom: 15%; right: 15%; animation-delay: 0.85s; }

        @keyframes nodePulse {
          0%, 100% {
            opacity: 0.4;
            box-shadow: 0 0 5px var(--accent-color);
            transform: translateX(-50%) scale(0.9);
          }
          50% {
            opacity: 1;
            box-shadow: 0 0 15px var(--accent-color), 0 0 25px rgba(var(--accent-rgb, 100, 255, 218), 0.5);
            transform: translateX(-50%) scale(1.2);
          }
        }

        /* Energy Pulses */
        .energy-pulse {
          position: absolute;
          width: 6px;
          height: 6px;
          background: #fff;
          border-radius: 50%;
          box-shadow: 0 0 8px #fff, 0 0 16px var(--accent-color), 0 0 24px rgba(var(--accent-rgb, 100, 255, 218), 0.5);
        }

        .ep-v1 { animation: pulseDown 2s linear infinite; }
        .ep-v2 { animation: pulseUp 2s linear infinite; animation-delay: 1s; }
        .ep-h1 { animation: pulseRight 2s linear infinite; animation-delay: 0.5s; }
        .ep-h2 { animation: pulseLeft 2s linear infinite; animation-delay: 1.5s; }
        .ep-d1 { animation: pulseDiag1 2.5s linear infinite; }
        .ep-d2 { animation: pulseDiag2 2.5s linear infinite; animation-delay: 1.25s; }

        @keyframes pulseDown {
          0% { top: 0; left: 50%; transform: translateX(-50%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; left: 50%; transform: translateX(-50%); opacity: 0; }
        }

        @keyframes pulseUp {
          0% { bottom: 0; left: 50%; transform: translateX(-50%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { bottom: 100%; left: 50%; transform: translateX(-50%); opacity: 0; }
        }

        @keyframes pulseRight {
          0% { left: 0; top: 50%; transform: translateY(-50%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 100%; top: 50%; transform: translateY(-50%); opacity: 0; }
        }

        @keyframes pulseLeft {
          0% { right: 0; top: 50%; transform: translateY(-50%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { right: 100%; top: 50%; transform: translateY(-50%); opacity: 0; }
        }

        @keyframes pulseDiag1 {
          0% { top: 0; left: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; left: 100%; opacity: 0; }
        }

        @keyframes pulseDiag2 {
          0% { top: 0; right: 0; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; right: 100%; opacity: 0; }
        }

        /* Connection Points */
        .connect-point {
          position: absolute;
          width: 4px;
          height: 4px;
          background: var(--accent-color);
          border-radius: 50%;
          animation: connectBlink 1s ease-in-out infinite;
        }

        .cp1 { top: 30%; left: 50%; transform: translateX(-50%); animation-delay: 0s; }
        .cp2 { top: 50%; left: 30%; transform: translateY(-50%); animation-delay: 0.25s; }
        .cp3 { top: 70%; left: 50%; transform: translateX(-50%); animation-delay: 0.5s; }
        .cp4 { top: 50%; left: 70%; transform: translateY(-50%); animation-delay: 0.75s; }

        @keyframes connectBlink {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; box-shadow: 0 0 8px var(--accent-color); }
        }

        .skill-node {
          position: absolute;
          width: 55px;
          height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(var(--surface-rgb, 30, 41, 59), 0.95);
          border: 2px solid var(--border-color);
          border-radius: 50%;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--accent-color);
          cursor: pointer;
          transition: box-shadow 0.3s, border-color 0.3s;
          backdrop-filter: blur(4px);
        }

        .skill-logo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
          border-radius: 50%;
        }

        .skill-node:hover {
          border-color: var(--accent-color);
          box-shadow: 0 0 25px var(--accent-color);
          transform: scale(1.2) !important;
        }

        /* Dark logo fix - invert for visibility on dark backgrounds */
        .skill-node.dark-logo {
          background: #ffffff;
        }

        .skill-node.dark-logo .skill-logo {
          padding: 4px;
        }

        .skill-bar-icon.dark-logo {
          background: #ffffff;
          padding: 2px;
          border-radius: 4px;
        }

        /* Progress Bars Styles */
        .skills-bars {
          flex: 1;
          max-width: 500px;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-height: 500px;
          overflow-y: auto;
          padding-right: 0.5rem;
        }

        .skills-bars::-webkit-scrollbar {
          width: 4px;
        }

        .skills-bars::-webkit-scrollbar-track {
          background: var(--surface-color);
          border-radius: 2px;
        }

        .skills-bars::-webkit-scrollbar-thumb {
          background: var(--accent-color);
          border-radius: 2px;
        }

        .skill-bar-item {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .skill-bar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .skill-bar-name {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: var(--text-color);
        }

        .skill-bar-icon {
          width: 20px;
          height: 20px;
          object-fit: contain;
          border-radius: 4px;
        }

        .skill-bar-percent {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--accent-color);
          font-weight: 600;
        }

        .skill-bar-track {
          width: 100%;
          height: 8px;
          background: var(--surface-color);
          border-radius: 4px;
          overflow: hidden;
          border: 1px solid var(--border-color);
        }

        .skill-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, 
            var(--accent-color) 0%, 
            rgba(var(--accent-rgb, 100, 255, 218), 0.8) 100%
          );
          border-radius: 4px;
          animation: fillBar 1.5s ease-out forwards;
          transform-origin: left;
          box-shadow: 0 0 12px rgba(var(--accent-rgb, 100, 255, 218), 0.6);
          position: relative;
          overflow: visible;
        }

        /* Bright pulsing orb at the end of progress bar */
        .skill-bar-fill::before {
          content: '';
          position: absolute;
          right: -6px;
          top: 50%;
          transform: translateY(-50%);
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: radial-gradient(circle, 
            #ffffff 0%, 
            #64ffda 30%,
            var(--accent-color) 60%, 
            transparent 100%
          );
          box-shadow: 
            0 0 6px #ffffff,
            0 0 12px var(--accent-color),
            0 0 20px var(--accent-color),
            0 0 35px rgba(var(--accent-rgb, 100, 255, 218), 0.8),
            0 0 50px rgba(var(--accent-rgb, 100, 255, 218), 0.5);
          animation: pulseGlow 1s ease-in-out infinite, colorShift 3s ease-in-out infinite;
          opacity: 0;
          animation-delay: 1.5s, 0s;
        }

        /* Bright shimmer sweep effect */
        .skill-bar-fill::after {
          content: '';
          position: absolute;
          top: -2px;
          left: -100%;
          width: 60%;
          height: calc(100% + 4px);
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.2) 25%,
            rgba(255, 255, 255, 0.5) 50%,
            rgba(255, 255, 255, 0.2) 75%,
            transparent 100%
          );
          animation: shimmer 2s ease-in-out infinite;
          animation-delay: 2s;
          border-radius: 4px;
        }

        @keyframes fillBar {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        @keyframes pulseGlow {
          0%, 100% {
            opacity: 0.7;
            transform: translateY(-50%) scale(0.9);
            filter: brightness(1);
          }
          50% {
            opacity: 1;
            transform: translateY(-50%) scale(1.4);
            filter: brightness(1.3);
          }
        }

        @keyframes colorShift {
          0%, 100% {
            filter: hue-rotate(0deg);
          }
          50% {
            filter: hue-rotate(30deg);
          }
        }

        @keyframes shimmer {
          0% {
            left: -60%;
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            left: 100%;
            opacity: 0;
          }
        }

        /* Responsive */
        @media (max-width: 900px) {
          .skills-container {
            flex-direction: column;
            gap: 2rem;
          }

          .globe-wrapper {
            width: 300px;
            height: 300px;
          }
          
          .globe {
            transform: scale(0.85);
          }

          .skill-node {
            width: 45px;
            height: 45px;
            font-size: 0.65rem;
          }

          .circuit-core {
            width: 120px;
            height: 120px;
          }

          .hex-hub {
            width: 32px;
            height: 32px;
          }

          .skills-bars {
            max-width: 100%;
            max-height: none;
            padding: 0 1rem;
          }
        }

        @media (max-width: 600px) {
          .globe-wrapper {
            width: 260px;
            height: 260px;
          }

          .globe {
            transform: scale(0.7);
          }

          .skill-node {
            width: 38px;
            height: 38px;
            font-size: 0.6rem;
          }

          .circuit-core {
            width: 100px;
            height: 100px;
          }

          .hex-hub {
            width: 28px;
            height: 28px;
          }

          .hex-inner-glow {
            width: 14px;
            height: 14px;
          }

          .skill-bar-item {
            gap: 0.3rem;
          }

          .skill-bar-name {
            font-size: 0.75rem;
          }

          .skill-bar-track {
            height: 6px;
          }
        }

        @media (max-width: 400px) {
          .globe-wrapper {
            width: 220px;
            height: 220px;
          }
          
          .globe {
            transform: scale(0.55);
          }

          .skill-node {
            width: 32px;
            height: 32px;
            font-size: 0.55rem;
          }

          .skill-node.dark-logo .skill-logo {
            padding: 2px;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
