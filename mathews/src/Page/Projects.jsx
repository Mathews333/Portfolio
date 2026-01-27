function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="project-card">
        <h3>GameCube – Video Game Store</h3>
        <p>
          A full-stack e-commerce platform built using Django. Includes user
          authentication, product management, admin dashboard, and order
          handling.
        </p>
        <p><b>Tech:</b> Django, Python, SQLite, HTML, CSS</p>
      </div>

      <div className="project-card">
        <h3>Service Booking System</h3>
        <p>
          A Django-based application allowing users to book services, manage
          appointments, and handle admin operations.
        </p>
        <p><b>Tech:</b> Django, Python, Bootstrap</p>
      </div>
    </section>
  );
}

export default Projects;
