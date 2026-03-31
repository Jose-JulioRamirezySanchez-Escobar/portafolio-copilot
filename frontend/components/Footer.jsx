import React from 'react';

function Footer() {
  const socialLinks = [
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: '💼' },
    { name: 'GitHub', url: 'https://github.com', icon: '🐙' },
    { name: 'Twitter', url: 'https://twitter.com', icon: '𝕏' },
    { name: 'Email', url: 'mailto:contact@example.com', icon: '✉️' }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <p className="copyright">&copy; 2026 Mi Portafolio. Todos los derechos reservados.</p>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-title">Conecta Conmigo</h3>
          <div className="social-links">
            {socialLinks.map((link) => (
              <a 
                key={link.name}
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                title={link.name}
              >
                <span className="social-icon">{link.icon}</span>
                <span className="social-name">{link.name}</span>
              </a>
            ))}
          </div>
        </div>
        
        <div className="footer-section">
          <p className="footer-tagline">Diseñado con <span className="heart">❤️</span> usando React + CSS</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
