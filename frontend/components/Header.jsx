import React from 'react';

function Header({ currentPage, setCurrentPage }) {
  return (
    <header className="header">
      <nav className="navbar">
        <h1 className="logo">Mi Portafolio</h1>
        <ul className="nav-links">
          <li>
            <button onClick={() => setCurrentPage('home')} 
                    className={currentPage === 'home' ? 'active' : ''}>
              Inicio
            </button>
          </li>
          <li>
            <button onClick={() => setCurrentPage('blog')} 
                    className={currentPage === 'blog' ? 'active' : ''}>
              Blog
            </button>
          </li>
          <li>
            <button onClick={() => setCurrentPage('contact')} 
                    className={currentPage === 'contact' ? 'active' : ''}>
              Contacto
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
