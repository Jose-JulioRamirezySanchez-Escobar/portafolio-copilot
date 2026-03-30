# Especificación Técnica: Portfolio Profesional Narrativo + Context Layers

**Versión**: 1.0  
**Fecha**: Marzo 30, 2026  
**Estado**: Aprobada  
**Autor**: GitHub Copilot Planning Agent

---

## 1. ¿Qué es el Proyecto y Para Quién es?

### Propósito
Crear un **portafolio profesional narrativo** que demuestre:
- Habilidades técnicas (React, CSS, JavaScript)
- Proyectos completados (portfolio)
- Experiencia reflexiva (blog)
- Capacidad de contacto directo (formulario)

### Usuario Target
1. **Empresas/Recruiters**: Buscan talento técnico
2. **Clientes potenciales**: Buscan servicios de desarrollo web
3. **Networking profesional**: Conexión con otros desarrolladores

### Scope
- **Incluido**: Portafolio estático responsivo, sin backend dinámico
- **Excluido**: Base de datos, autenticación, comercio electrónico, chat en tiempo real

---

## 2. Stack Tecnológico

### Stack Frontend
- **Runtime**: Node.js 18+
- **Framework**: React 18.2 (funcional con hooks)
- **Build**: Vite 4.3
- **Styling**: CSS3 puro (variables, grid, flexbox)
- **Estado**: useState únicamente
- **Navegación**: State-based (sin React Router)

### Versiones Exactas
```json
{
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

### Prohibido
❌ Tailwind CSS, Bootstrap, MUI, Chakra, Framer Motion, React Router, Redux, TypeScript, Sass/LESS, CSS-in-JS

---

## 3. Estructura de Carpetas

```
portafolio-copilot/
├── .copilot/copilot-instructions.md      # Contexto Global
├── frontend/copilot-instructions.md      # Contexto React  
├── backend/copilot-instructions.md       # Contexto Node.js
├── components/                           # 8 componentes React
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Skills.jsx
│   ├── SkillBadge.jsx
│   ├── Projects.jsx
│   ├── Blog.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── public/index.html
├── docs/SPEC.md
├── App.jsx
├── index.jsx
├── App.css
├── package.json
├── vite.config.js
├── copilot-instructions.md
├── .gitignore
└── .copilotignore
```

---

## 4. Modelo de Datos

### Skills
```jsx
const skills = ["React", "JavaScript", "CSS", "Node.js", "Git"];
```

### Projects
```jsx
[{
  id: 1,
  title: "string",
  description: "string",
  technologies: ["React", "CSS"]
}]
```

### BlogPosts
```jsx
[{
  id: 1,
  title: "string",
  excerpt: "string",
  date: "YYYY-MM-DD"
}]
```

### ContactForm
```jsx
{
  name: "string",
  email: "string",
  message: "string"
}
```

---

## 5. Decisiones de Arquitectura

- **Navigation**: State-based con `useState('currentPage')`
- **State Management**: `useState` local, sin Redux/Context
- **Components**: Funcionales únicamente
- **Styling**: CSS puro en App.css
- **Context Layers**: 4 niveles (Global, Proyecto, Frontend, Backend)

---

## 6. Instrucciones por Componente

### App.jsx (EDIT manual)
- Import React, useState, todos los componentes
- State: currentPage = "home"
- Renderizado condicional
- Header y Footer siempre visibles

### Header.jsx (EDIT manual)
- Props: {currentPage, setCurrentPage}
- 3 botones: Inicio, Blog, Contacto
- Clases: header, navbar, nav-links, active

### Hero.jsx (EDIT manual)
- Section con h1, p, botón CTA
- Centrado, gradiente CSS

### SkillBadge.jsx (AUTOCOMPLETE)
- Props: {skill}
- Render: `<span className="skill-badge">{skill}</span>`

### Skills.jsx (AUTOCOMPLETE)
- Array: ["React", "JavaScript", "CSS", "Node.js", "Git"]
- Mapeo con SkillBadge
- Sección "Sobre mí"

### Projects.jsx (CHAT/Ask)
- Array de proyectos
- Grid CSS (3 cols responsivo)
- Mejora legibilidad

### Blog.jsx (AGENT)
- 3 posts sobre tecnología
- Estructura: id, title, excerpt, date
- Render: article con className="blog-post"

### Contact.jsx (EDIT manual)
- Form con name, email, message
- handleChange, handleSubmit
- console.log (sin servidor)

### Footer.jsx (EDIT manual)
- Copyright
- 3 social links (LinkedIn, GitHub, Twitter)

### App.css (EDIT + CHAT)
- Variables CSS
- Reset global
- Mobile-first responsive
- 3 breakpoints: 480px, 768px, 1920px

---

## 7. Validación

### Checklist Pre-Deploy
✅ npm install sin errores  
✅ npm run dev funciona  
✅ Header con navegación  
✅ Hero centrado  
✅ Skills como badges  
✅ Projects grid responsivo  
✅ Blog con 3 posts  
✅ Contact form funciona  
✅ Footer visible  
✅ Responsive (3 tamaños)

---

## 8. Guardrails

### Si Copilot alucina
1. Rechaza generación
2. Actualiza `.copilot/copilot-instructions.md`
3. Reenvía prompt más específico
4. Documenta en hallucinations.md

---

**ESPECIFICACIÓN APROBADA. LISTO PARA IMPLEMENTACIÓN.**
