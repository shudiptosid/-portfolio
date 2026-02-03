const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <h2 className="title-center">Get In Touch</h2>
      <div className="contact-content">
        <p>
          I'm currently looking for new opportunities and open to collaboration.
          Whether you have a question about IoT, need a prototype, or just want to say hi!
        </p>

        <div className="contact-links">
          <a href="mailto:shudiptogain104@gmail.com" className="email-link">shudiptogain104@gmail.com</a>
          <span className="separator">|</span>
          <a href="tel:+918389090990" className="phone-link">+91-8389 090990</a>
        </div>

        <a href="mailto:shudiptogain104@gmail.com" className="email-button">
          Say Hello
        </a>

        <div className="social-links">
          <a href="https://github.com/shudiptosid" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/shudiptogain/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://www.circuitcrafters.cc" target="_blank" rel="noopener noreferrer">Circuit Crafters</a>
        </div>
      </div>

      <footer className="footer">
        <p>Designed & Built by Shudipto Gain</p>
      </footer>

      <style>{`
          .contact-section {
            align-items: center;
            text-align: center;
            margin-bottom: 0;
            min-height: 80vh; 
            justify-content: center;
          }
  
          .title-center {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--text-main);
            margin-bottom: 2rem;
          }
  
          .contact-content {
            max-width: 600px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
  
          .contact-content p {
            color: var(--text-muted);
            font-size: 1.1rem;
            margin-bottom: 2rem;
            line-height: 1.6;
          }

          .contact-links {
              margin-bottom: 2rem;
              font-family: var(--font-mono);
              color: var(--text-main);
          }
          
          .contact-links a {
              color: var(--text-main);
              transition: color 0.2s;
          }
           .contact-links a:hover {
              color: var(--accent-color);
          }

          .separator {
              margin: 0 1rem;
              color: var(--accent-color);
          }
  
          .email-button {
            display: inline-block;
            padding: 1.25rem 2rem;
            border: 1px solid var(--accent-color);
            color: var(--accent-color);
            border-radius: 4px;
            font-family: var(--font-mono);
            transition: all 0.2s ease;
            margin-bottom: 3rem;
          }
  
          .email-button:hover {
            background: rgba(100, 255, 218, 0.1);
          }

          .social-links {
              display: flex;
              gap: 2rem;
              font-family: var(--font-mono);
              font-size: 0.9rem;
          }
          
          .social-links a {
              color: var(--text-muted);
          }
          
          .social-links a:hover {
              color: var(--accent-color);
          }
  
          .footer {
            margin-top: auto;
            padding-top: 4rem;
            padding-bottom: 2rem;
            color: var(--text-muted);
            font-family: var(--font-mono);
            font-size: 0.8rem;
          }

          @media (max-width: 768px) {
            .contact-section {
              padding: 4rem 1rem;
            }

            .title-center {
              font-size: 2rem;
            }

            .contact-content p {
              font-size: 1rem;
            }
          }

          @media (max-width: 480px) {
            .title-center {
              font-size: 1.75rem;
            }

            .contact-links {
              display: flex;
              flex-direction: column;
              gap: 0.5rem;
            }

            .separator {
              display: none;
            }

            .email-button {
              padding: 1rem 1.5rem;
              font-size: 0.9rem;
            }

            .social-links {
              gap: 1.5rem;
              font-size: 0.85rem;
            }
          }
        `}</style>
    </section>
  );
};

export default Contact;
