# Pasos para Construir Portfolio + Context Layers

## 📋 Índice
- [FASE 1: Context Layers](#fase-1-context-layers)
- [FASE 2: Construcción Base](#fase-2-construcción-base)

---

## FASE 1: Context Layers ⚙️

### Paso 1: Crear estructura de directorios

```bash
# Crear carpetas principales
mkdir .copilot
mkdir frontend
mkdir backend
mkdir components
mkdir styles

# Navegar al proyecto
cd c:\Users\Coder\Proyectos\portafolio-copilot
```

### Paso 2: Crear `.copilot/copilot-instructions.md` (Contexto Global)

```bash
# Crear el archivo
type nul > .copilot\copilot-instructions.md
```

**Contenido a agregar en `.copilot/copilot-instructions.md`:**
```markdown
# Copilot Instructions (Global)

## Rol
Actúa como un desarrollador senior.

## Estilo de código
- Código limpio y legible
- Nombres claros
- Evitar duplicación

## Stack
- React
- Node.js
- CSS básico

## Reglas
- No usar librerías externas
- Priorizar accesibilidad
- Componentes reutilizables
```

### Paso 3: Crear `copilot-instructions.md` en raíz (Contexto del Proyecto)

```bash
# Crear el archivo
type nul > copilot-instructions.md
```

**Contenido a agregar en `copilot-instructions.md`:**
```markdown
# Contexto del Proyecto

## Tipo de proyecto
Portfolio Profesional Narrativo

## Objetivo
Mostrar habilidades técnicas, proyectos relevantes y experiencia para atraer clientes y empresas

## Usuario objetivo
Empresas, clientes potenciales, recruiters

## Componentes clave
- Header (navegación)
- Hero (sección principal)
- Skills (habilidades técnicas como badges)
- Projects (portafolio de proyectos)
- Blog (sección de artículos)
- Contact (formulario de contacto)
- Footer (pie de página)

## Reglas
- Código modular
- Evitar duplicación
- Componentes reutilizables
- Responsivo (mobile-first)
- Sin librerías externas
```

### Paso 4: Crear `frontend/copilot-instructions.md` (Contexto Frontend)

```bash
# Crear el archivo
type nul > frontend\copilot-instructions.md
```

**Contenido a agregar en `frontend/copilot-instructions.md`:**
```markdown
# Frontend Context

## Framework
React

## Reglas
- Componentes funcionales
- Separar lógica y UI
- Accesibilidad básica
- Hooks: useState para estado local

## Estilo
- CSS simple (sin Tailwind)
- Responsive (mobile-first)
- Variables CSS para colores y espaciado
```

### Paso 5: Crear `backend/copilot-instructions.md` (Contexto Backend)

```bash
# Crear el archivo
type nul > backend\copilot-instructions.md
```

**Contenido a agregar en `backend/copilot-instructions.md`:**
```markdown
# Backend Context

## Entorno
Node.js

## Reglas
- Código organizado por capas
- Validación básica
- Código claro y mantenible

## API
- Endpoints REST
- JSON responses
```

### Paso 6: Crear `.gitignore`

```bash
# Crear el archivo
type nul > .gitignore
```

**Contenido a agregar en `.gitignore`:**
```
node_modules/
dist/
build/
.env
.env.local
.DS_Store
*.log
npm-debug.log*
yarn-debug.log*
.vscode/
.idea/
*.swp
*.swo
```

### Paso 7: Crear `.copilotignore`

```bash
# Crear el archivo
type nul > .copilotignore
```

**Contenido a agregar en `.copilotignore`:**
```
node_modules/
dist/
build/
.env
.env.local
*.log
.git/
```

### Paso 8: Inicializar Git (opcional pero recomendado)

```bash
# Inicializar repositorio git
git init

# Agregar todos los archivos de configuración
git add .gitignore .copilotignore .copilot/ frontend/ backend/
git add copilot-instructions.md

# Commit inicial
git commit -m "feat: agregar context layers y estructura base"
```

✅ **FASE 1 COMPLETADA: El contexto está configurado.**

---

## FASE 2: Construcción Base 🛠️

### Paso 9: Crear `App.jsx` (Raíz con estructura base)

```bash
# Crear el archivo
type nul > App.jsx
```

**Contenido inicial en `App.jsx`:**
```jsx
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
```

### Paso 10: Crear componente `Header.jsx`

```bash
# Crear el archivo
type nul > components\Header.jsx
```

**Contenido en `components/Header.jsx`:**
```jsx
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
```

### Paso 11: Crear componente `Hero.jsx`

```bash
# Crear el archivo
type nul > components\Hero.jsx
```

**Contenido en `components/Hero.jsx`:**
```jsx
import React from 'react';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Bienvenido a mi Portafolio</h1>
        <p>Desarrollador Full Stack apasionado por crear experiencias digitales únicas</p>
        <button className="cta-button">Ver mis proyectos</button>
      </div>
    </section>
  );
}

export default Hero;
```

### Paso 12: Crear componente `SkillBadge.jsx` (reutilizable)

```bash
# Crear el archivo
type nul > components\SkillBadge.jsx
```

**Contenido en `components/SkillBadge.jsx`:**
```jsx
import React from 'react';

function SkillBadge({ skill }) {
  return (
    <span className="skill-badge">
      {skill}
    </span>
  );
}

export default SkillBadge;
```

### Paso 13: Crear componente `Skills.jsx` (Modo Autocompletado)

```bash
# Crear el archivo
type nul > components\Skills.jsx
```

**Contenido en `components/Skills.jsx` (básico para que completes con Copilot):**
```jsx
import React from 'react';
import SkillBadge from './SkillBadge';

function Skills() {
  const skills = ["React"];
  // 👆 Utiliza Copilot Autocompletado aquí para completar más skills
  
  const aboutMe = "Soy un desarrollador";
  // 👆 Utiliza Copilot Autocompletado para ampliar esta sección

  return (
    <section className="skills">
      <h2>Habilidades</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <SkillBadge key={index} skill={skill} />
        ))}
      </div>
      
      <h2>Sobre mí</h2>
      <p>{aboutMe}</p>
    </section>
  );
}

export default Skills;
```

**Para usar Modo Autocompletado:**
1. Abre `components/Skills.jsx`
2. Posiciona el cursor después de `const skills = ["React"` 
3. Presiona `Ctrl + Shift + A` o escribe más y deja que Copilot sugiera
4. Acepta las sugerencias

### Paso 14: Crear componente `Projects.jsx`

```bash
# Crear el archivo
type nul > components\Projects.jsx
```

**Contenido en `components/Projects.jsx`:**
```jsx
import React from 'react';

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Proyecto 1",
      description: "Descripción del proyecto",
      technologies: ["React", "CSS"]
    }
  ];

  return (
    <section className="projects">
      <h2>Mis Proyectos</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-tags">
              {project.technologies.map((tech, idx) => (
                <span key={idx} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
```

### Paso 15: Crear componente `Blog.jsx` (Modo Agent)

```bash
# Crear el archivo
type nul > components\Blog.jsx
```

**Contenido inicial en `components/Blog.jsx`:**
```jsx
import React from 'react';

function Blog() {
  const posts = [
    {
      id: 1,
      title: "Artículo 1",
      excerpt: "Resumen del artículo",
      date: "2026-03-01"
    }
  ];

  return (
    <section className="blog">
      <h2>Mi Blog</h2>
      <div className="blog-posts">
        {posts.map((post) => (
          <article key={post.id} className="blog-post">
            <h3>{post.title}</h3>
            <p className="date">{post.date}</p>
            <p>{post.excerpt}</p>
            <a href="#" className="read-more">Leer más</a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blog;
```

**Para expandir con Modo Agent:**
1. Abre el chat de Copilot (`Ctrl + L`)
2. Pregunta: *"Crea una página de Blog con 3 artículos de ejemplo sobre tecnología"*
3. Deja que Copilot genere el código
4. Copia el contenido generado

### Paso 16: Crear componente `Contact.jsx`

```bash
# Crear el archivo
type nul > components\Contact.jsx
```

**Contenido en `components/Contact.jsx`:**
```jsx
import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulario enviado:', formData);
  };

  return (
    <section className="contact">
      <h2>Contacto</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          name="name"
          placeholder="Tu nombre"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Tu email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Tu mensaje"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
        <button type="submit" className="submit-button">Enviar</button>
      </form>
    </section>
  );
}

export default Contact;
```

### Paso 17: Crear componente `Footer.jsx`

```bash
# Crear el archivo
type nul > components\Footer.jsx
```

**Contenido en `components/Footer.jsx`:**
```jsx
import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2026 Mi Portafolio. Todos los derechos reservados.</p>
      <div className="social-links">
        <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="#" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="#" target="_blank" rel="noopener noreferrer">Twitter</a>
      </div>
    </footer>
  );
}

export default Footer;
```

### Paso 18: Crear `App.css` (Estilos base responsive)

```bash
# Crear el archivo
type nul > App.css
```

**Contenido en `App.css`:**
```css
/* Variables CSS */
:root {
  --primary-color: #0066cc;
  --text-dark: #333;
  --text-light: #666;
  --bg-light: #f5f5f5;
  --border-color: #ddd;
  --spacing-base: 1rem;
  --spacing-lg: 2rem;
}

/* Reset y estilos globales */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: var(--text-dark);
  line-height: 1.6;
  background-color: #fff;
}

.App {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Header y Navegación */
.header {
  background-color: var(--primary-color);
  color: white;
  padding: var(--spacing-base);
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  flex-wrap: wrap;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: var(--spacing-lg);
}

.nav-links button {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 1rem;
  padding: var(--spacing-base) 0;
  transition: opacity 0.3s;
}

.nav-links button:hover,
.nav-links button.active {
  opacity: 0.7;
  text-decoration: underline;
}

/* Hero Section */
.hero {
  background: linear-gradient(135deg, var(--primary-color), #0052a3);
  color: white;
  padding: 4rem var(--spacing-base);
  text-align: center;
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-content h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.hero-content p {
  font-size: 1.3rem;
  margin-bottom: 2rem;
}

.cta-button {
  background-color: white;
  color: var(--primary-color);
  border: none;
  padding: 0.75rem 2rem;
  font-size: 1rem;
  border-radius: 5px;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

/* Skills Section */
.skills {
  padding: var(--spacing-lg);
  background-color: var(--bg-light);
}

.skills h2 {
  margin-bottom: var(--spacing-base);
  color: var(--primary-color);
}

.skills-container {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-base);
  margin-bottom: var(--spacing-lg);
}

.skill-badge {
  display: inline-block;
  background-color: var(--primary-color);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  transition: transform 0.2s;
}

.skill-badge:hover {
  transform: scale(1.1);
}

/* Projects Section */
.projects {
  padding: var(--spacing-lg);
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.projects h2 {
  margin-bottom: var(--spacing-base);
  color: var(--primary-color);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-lg);
}

.project-card {
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: var(--spacing-base);
  transition: box-shadow 0.3s;
}

.project-card:hover {
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.project-card h3 {
  color: var(--primary-color);
  margin-bottom: 0.5rem;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.tech-tag {
  background-color: #e8f0fe;
  color: var(--primary-color);
  padding: 0.3rem 0.7rem;
  border-radius: 3px;
  font-size: 0.85rem;
}

/* Blog Section */
.blog {
  padding: var(--spacing-lg);
  background-color: var(--bg-light);
}

.blog h2 {
  margin-bottom: var(--spacing-base);
  color: var(--primary-color);
}

.blog-posts {
  display: grid;
  gap: var(--spacing-base);
}

.blog-post {
  background-color: white;
  padding: var(--spacing-base);
  border-radius: 8px;
  border-left: 4px solid var(--primary-color);
}

.blog-post h3 {
  color: var(--primary-color);
  margin-bottom: 0.5rem;
}

.blog-post .date {
  font-size: 0.85rem;
  color: var(--text-light);
  margin-bottom: 0.5rem;
}

.read-more {
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 500;
}

.read-more:hover {
  text-decoration: underline;
}

/* Contact Section */
.contact {
  padding: var(--spacing-lg);
}

.contact h2 {
  margin-bottom: var(--spacing-base);
  color: var(--primary-color);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-base);
  max-width: 500px;
}

.contact-form input,
.contact-form textarea {
  padding: 0.75rem;
  border: 1px solid var(--border-color);
  border-radius: 5px;
  font-family: inherit;
  font-size: 1rem;
}

.contact-form textarea {
  resize: vertical;
  min-height: 150px;
}

.submit-button {
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

.submit-button:hover {
  background-color: #0052a3;
}

/* Footer */
.footer {
  background-color: var(--text-dark);
  color: white;
  text-align: center;
  padding: var(--spacing-lg);
  margin-top: auto;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: var(--spacing-base);
  margin-top: 1rem;
}

.social-links a {
  color: white;
  text-decoration: none;
  transition: opacity 0.3s;
}

.social-links a:hover {
  opacity: 0.7;
}

/* Responsive Design */
@media (max-width: 768px) {
  .nav-links {
    gap: var(--spacing-base);
  }

  .hero-content h1 {
    font-size: 2rem;
  }

  .hero-content p {
    font-size: 1rem;
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }

  @media (max-width: 480px) {
    .navbar {
      flex-direction: column;
      gap: var(--spacing-base);
    }

    .nav-links {
      flex-direction: column;
      gap: 0.5rem;
      width: 100%;
    }

    .skills-container {
      justify-content: center;
    }
  }
}
```

### Paso 19: Crear `index.jsx` (entry point)

```bash
# Crear el archivo
type nul > index.jsx
```

**Contenido en `index.jsx`:**
```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### Paso 20: Crear `package.json`

```bash
# Crear el archivo
type nul > package.json
```

**Contenido en `package.json`:**
```json
{
  "name": "portafolio-copilot",
  "version": "1.0.0",
  "description": "Portfolio profesional narrativo creado con React y Copilot",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.3.0"
  }
}
```

### Paso 21: Realizar commit final

```bash
# Agregar todos los componentes
git add components/ App.jsx App.css index.jsx package.json

# Realizar commit
git commit -m "feat: crear estructura base del portafolio con componentes React"

# Ver historial de commits
git log --oneline
```

---

## 🎯 Próximos Pasos (Ya en Modo Edición)

### Paso 22: Usar Modo Autocompletado en Skills
1. Abre `components/Skills.jsx`
2. Posiciona el cursor en `const skills = ["React",`
3. Presiona `Ctrl + Shift + A` (Copilot Autocompletado)
4. Acepta las sugerencias para agregar más skills

### Paso 23: Usar Modo Ask
1. Selecciona el código de `Projects` en `App.jsx`
2. Abre el chat: `Ctrl + L`
3. Pregunta: *"¿Cómo puedo mejorar la lógica de este mapa de proyectos?"*

### Paso 24: Usar Modo Edit
1. Selecciona los skills en `components/Skills.jsx`
2. Presiona `Ctrl + I` (Copilot Edit)
3. Pide: *"Convierte esto en badges visuales más atractivos"*

### Paso 25: Usar Modo Agent
1. Abre el panel de Copilot Edits
2. Solicita: *"Expande el Blog con 3 artículos de ejemplo sobre tecnología"*

---

## ✅ Verificación Final

```bash
# Verificar estructura completa
dir /s

# Verificar que no hay errores
npm install

# Iniciar servidor de desarrollo
npm run dev
```

---

**¡Listo! Tu portafolio está completamente configurado. 🎉**
