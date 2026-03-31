import React from 'react';

function Blog() {
  const posts = [
    {
      id: 1,
      title: "React Hooks: Guía Completa 2026",
      excerpt: "Aprende cómo usar useState, useEffect y custom hooks para manejar estado en aplicaciones React modernas sin necesidad de clases",
      date: "2026-03-25"
    },
    {
      id: 2,
      title: "CSS Grid vs Flexbox: Cuándo usar cada uno",
      excerpt: "Análisis profundo de las diferencias entre Grid y Flexbox, casos de uso reales y ejemplos prácticos para responsive design",
      date: "2026-03-20"
    },
    {
      id: 3,
      title: "Mejores prácticas en arquitectura de componentes",
      excerpt: "Patrones y convenciones para estructurar componentes reutilizables, mantenibles y escalables en React",
      date: "2026-03-15"
    },
    {
      id: 4,
      title: "JavaScript: De novato a intermediario",
      excerpt: "Domina conceptos clave como closures, async/await, spread operator y destructuring que elevarán tu nivel de programación",
      date: "2026-03-10"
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
