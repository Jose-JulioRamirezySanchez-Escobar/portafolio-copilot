import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus('success: ¡Mensaje enviado exitosamente!');
        setFormData({ name: '', email: '', message: '' });
        console.log('✅ Mensaje enviado al backend:', data);
        setTimeout(() => setSubmitStatus(''), 3000);
      } else {
        setSubmitStatus(`error: ${data.error || 'Error al enviar el mensaje'}`);
        console.error('❌ Error del servidor:', data);
      }
    } catch (error) {
      setSubmitStatus('error: Error de conexión con el servidor');
      console.error('❌ Error de conexión:', error);
    } finally {
      setIsLoading(false);
    }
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
          disabled={isLoading}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Tu email"
          value={formData.email}
          onChange={handleChange}
          disabled={isLoading}
          required
        />
        <textarea
          name="message"
          placeholder="Tu mensaje"
          value={formData.message}
          onChange={handleChange}
          disabled={isLoading}
          required
        ></textarea>
        <button type="submit" className="submit-button" disabled={isLoading}>
          {isLoading ? 'Enviando...' : 'Enviar'}
        </button>
        {submitStatus && (
          <div className={`form-status ${submitStatus.includes('error') ? 'error' : 'success'}`}>
            {submitStatus.replace(/^error:\s/, '').replace(/^success:\s/, '')}
          </div>
        )}
      </form>
    </section>
  );
}

export default Contact;
