import React, { useState } from 'react';
import './App.css';

// Importar componentes
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="App">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      {currentPage === 'home' && (
        <>
          <Hero />
          <Skills />
          <Projects />
        </>
      )}
      
      {currentPage === 'blog' && <Blog />}
      {currentPage === 'contact' && <Contact />}
      
      <Footer />
    </div>
  );
}

export default App;
