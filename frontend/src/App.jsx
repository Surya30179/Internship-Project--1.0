import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [experience, setExperience] = useState([]);

  useEffect(() => {
    // Fetch data from our Node/Express Backend
    const fetchData = async () => {
      try {
        const projRes = await fetch('http://localhost:5000/api/projects');
        const projData = await projRes.json();
        setProjects(projData);

        const expRes = await fetch('http://localhost:5000/api/experience');
        const expData = await expRes.json();
        setExperience(expData);
      } catch (err) {
        console.error("Failed to fetch data", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="container nav-content">
          <a href="#" className="logo">Portfolio.</a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-blob"></div>
        <div className="container hero-content fade-in">
          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', textAlign: 'center' }}>Hello, I'm Chikkala Shanmukha Surya</h2>
          <h1>Full Stack Developer</h1>
          <p>I'm a 3rd-year Computer Science and Engineering student at RMK Engineering College, passionate about building beautiful, scalable, and responsive web applications using the MERN stack.</p>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section" id="experience">
        <div className="container">
          <h2>Experience</h2>
          <div className="grid grid-cols-2">
            {experience.map(exp => (
              <div key={exp._id} className="glass-card">
                <h3 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>{exp.role}</h3>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>{exp.company}</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{exp.dates}</p>
                <p>{exp.description}</p>
              </div>
            ))}
            {experience.length === 0 && <p>Loading experience...</p>}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section" id="projects">
        <div className="container">
          <h2>Featured Projects</h2>
          <div className="grid grid-cols-2">
            {projects.map(project => (
              <div key={project._id} className="glass-card project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.techStack.map((tech, idx) => (
                    <span key={idx} className="tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.githubLink} className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>GitHub</a>
                  <a href={project.liveLink} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Live Demo</a>
                </div>
              </div>
            ))}
            {projects.length === 0 && <p>Loading projects...</p>}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section" id="contact" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2>Let's Connect</h2>
          <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <p>I'm currently looking for new opportunities and internships. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <a href="https://www.linkedin.com/in/chikkala-shanmukha-surya-7bbb47365" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Connect on LinkedIn</a>
              <a href="mailto:hello@example.com" className="btn btn-outline">Send Email</a>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-secondary)', borderTop: '1px solid var(--glass-border)' }}>
        <p>© 2026 Portfolio. Built with MERN Stack.</p>
      </footer>
    </div>
  );
}

export default App;
