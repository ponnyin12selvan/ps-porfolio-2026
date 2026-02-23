function App() {
  return (
    <>
      <nav>
        <h2 className="logo">PONNYINSELVAN R</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="hero">
        <h1>Hi, I'm <span>Ponnyinselvan R</span></h1>
        <p>Software Developer | Python | Flask | React | Full Stack Developer</p>
        <a href="#contact" className="btn">Hire Me</a>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am an engineering student interested in building modern web applications and improving my development skills.
I have experience with UI/UX design, HTML, Java, JavaScript, and React, and I enjoy creating clean and user-friendly interfaces.
I have also explored the basics of IoT through practical projects and real-world problem solving.
        </p>
      </section>

      <section id="skills" className="section dark">
        <h2>Skills</h2>
        <div className="skills">
          <span>Java</span>
          <span>Ui/Ux</span>
          <span>Flask</span>
          <span>React</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>SQL</span>
          <span>Power BI</span>
          <span>IoT</span>
          <span>Git & GitHub</span>
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="cards">

          <div className="card">
            <h3>Innovators HUB Music App</h3>
            <p>
              A modern music streaming web application built using React and Tailwind CSS.
              Designed with a responsive UI and interactive music controls.
            </p>
          </div>

          <div className="card">
            <h3>JioSaavn Clone</h3>
            <p>
              A functional clone of JioSaavn developed using React.
              Includes playlist interface and dynamic music player UI.
            </p>
          </div>

          <div className="card">
            <h3>Recipe Web Application</h3>
            <p>
              A full-stack recipe management system built with Flask and Python.
              Users can browse, add, and manage recipes dynamically.
            </p>
          </div>

          <div className="card">
            <h3>Algenius power based ml</h3>
            <p>
              An ML-based energy optimization project that analyzes power consumption patterns and predicts energy usage to improve efficiency.
The system uses machine learning algorithms to monitor data, identify usage trends, and provide intelligent insights for smarter power management.
            </p>
          </div>

          <div className="card">
            <h3>Scientific Calculator</h3>
            <p>
              A web-based calculator developed using HTML, CSS, and JavaScript.
              Supports both basic and advanced mathematical operations.
            </p>
          </div>

        </div>
      </section>

      <section id="contact" className="section dark">
        <h2>Contact Me</h2>
        <p>Email: ponnyinselvanatr@email.com</p>
        <p>GitHub: https://github.com/ponnyin12selvan</p>
        <p>LinkedIn: www.linkedin.com/in/ponnyinselvan-r-81149628a</p>
      </section>

      <footer>
        <p>© 2026 Ponnyinselvan. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;