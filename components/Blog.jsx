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
