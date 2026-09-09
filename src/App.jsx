import { useState } from "react";
import "./App.css";
import profilePic from "./assets/vamsi.jpg";


const projects = [
  {
    icon: "🌧️",
    title: "Rainfall Prediction ML Model",
    description:
      "Developed a comprehensive machine learning model using Random Forest algorithm to predict rainfall patterns from Kaggle dataset with advanced preprocessing and hyperparameter tuning.",

    features: [
      "Random Forest algorithm implementation",
      "Advanced data cleaning and preprocessing",
      "Feature selection optimization",
      "Hyperparameter tuning and cross-validation",
    ],

    technologies: [
      "Python",
      "Machine Learning",
      "Random Forest",
      "Pandas",
      "NumPy",
    ],
  },

  {
    icon: "🎬",
    title: "Movie Recommendation System",
    description:
      "Developed an intelligent movie recommendation system that suggests top 5 similar movies using metadata analysis and machine learning algorithms.",

    features: [
      "Content-based filtering algorithm",
      "Top 5 similar movies suggestion",
      "Interactive web interface",
      "Real-time movie recommendations",
    ],

    technologies: [
      "Python",
      "Machine Learning",
      "Streamlit",
      "Pandas",
      "Scikit-learn",
    ],
  },
{
  icon: "📸",

  title: "Face Recognition Automatic Attendance System",

  description:
    "Developed an automated attendance system that uses face recognition to identify registered individuals and record their attendance efficiently.",

  features: [
    "Real-time face detection and recognition",
    "Automatic attendance marking",
    "Face registration and identification",
    "Attendance record management",
    "Reduced manual attendance effort",
  ],

  technologies: [
    "Python",
    "OpenCV",
    "Face Recognition",
    "NumPy",
    "SQL",
  ],
},


  {
    icon: "💼",
    title: "Personal Portfolio Website",
    description:
      "Created a responsive personal portfolio website showcasing skills, projects, education, certifications and contact details with a modern interactive design.",

    features: [
      "Responsive design",
      "Smooth scrolling navigation",
      "Interactive components",
      "Modern UI design",
      "Dynamic project section",
    ],

    technologies: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Vite",
    ],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio">

      {/* ==============================
          HAMBURGER MENU BUTTON
      ============================== */}
      <button
        className="hamburger-button"
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
      >
        ☰
      </button>


      {/* ==============================
          SIDE MENU
      ============================== */}
      <div className={`side-menu ${menuOpen ? "side-menu-open" : ""}`}>

        <button
          className="close-menu"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          ×
        </button>

        <div className="side-menu-options">

          <a
            href="#education"
            onClick={() => setMenuOpen(false)}
          >
            Education
          </a>

          <a
            href="#certifications"
            onClick={() => setMenuOpen(false)}
          >
            Certificates
          </a>

        </div>
      </div>


      {/* ==============================
          NAVIGATION BAR
      ============================== */}
      <nav className="navbar">

        <div className="logo">
        </div>

        <div className="nav-links">

          <a href="#home">Home</a>

          <a href="#about">About</a>

          <a href="#skills">Skills</a>

          <a href="#projects">Projects</a>

          <a href="#contact">Contact</a>

        </div>

      </nav>


      {/* ==============================
          HOME / HERO SECTION
      ============================== */}
      <section id="home" className="hero">

        <div className="hero-content">

          <p className="welcome">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm{" "}
            <span>
              Vendra Sasi Sarad Vamsi
            </span>
          </h1>

          <h2>
            Software Developer
          </h2>

          <p>
            I am passionate about software development and
            building modern, responsive and user-friendly
            applications. Proficient in Python, Java, C,
            and SQL, with hands-on experience designing
            end-to-end ML pipelines—from data preprocessing
            and model development to interactive user
            interfaces. Skilled in software testing
            methodologies, UI frameworks, and translating
            complex algorithmic challenges into robust,
            production-ready solutions. Passionate about
            leveraging AI and modern engineering practices
            to build high-impact digital products.
          </p>


          {/* BUTTONS */}
          <div className="hero-buttons">

            <a
              href="#projects"
              className="btn primary"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="btn secondary"
            >
              Contact Me
            </a>

            <a
            href="https://drive.google.com/file/d/19SVtpgsmjg54CkMStvvMW7GyGOnPU8gl/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            My Resume
          </a>

          </div>

        </div>


        {/* PROFILE PHOTO */}
        <div className="profile-container">

          <img
            src={profilePic}
            alt="Vendra Sasi Sarad Vamsi"
            className="profile-image"
          />

        </div>

      </section>


      {/* ==============================
          ABOUT SECTION
      ============================== */}
      <section id="about" className="about-section">

        <div className="about-heading">

          <p className="section-label">
            GET TO KNOW ME
          </p>

          <h2>
            About <span>Me</span>
          </h2>

        </div>


        <div className="about-layout">

          {/* CLOUD ABOUT CARD */}
          <div className="about-cloud">

            <div className="cloud-circle cloud-circle-top">
            </div>

            <div className="cloud-circle cloud-circle-bottom">
            </div>

            <div className="about-content">

              <h3>
                Hello! I'm Vamsi
              </h3>

              <p>
                I am a passionate Software Developer with a
                strong interest in software development,
                artificial intelligence, machine learning
                and modern technologies.
              </p>

              <p>
                I am proficient in Python, Java, C and SQL,
                with hands-on experience in developing
                applications, designing machine learning
                pipelines and building user-friendly
                interfaces.
              </p>

              <p>
                I also have experience with software testing
                methodologies and enjoy solving complex
                problems by creating reliable and
                production-ready solutions.
              </p>

            </div>

          </div>


          {/* A LITTLE ABOUT MYSELF */}
          <div className="myself-card">

            <p className="myself-label">
              A LITTLE ABOUT MYSELF
            </p>

            <h3>
              More Than Just <span>Code</span>
            </h3>

            <p>
              I am someone who enjoys learning, exploring
              technology and turning ideas into practical
              solutions. I believe that good software is not
              only about writing code, but also about
              understanding problems and creating experiences
              that are simple and useful.
            </p>

            <p>
              Outside of development, I enjoy continuously
              improving my technical knowledge, exploring
              new technologies and challenging myself with
              new problems.
            </p>

            <div className="myself-highlights">

              <div>
                <strong>01</strong>
                <span>Continuous Learning</span>
              </div>

              <div>
                <strong>02</strong>
                <span>Problem Solving</span>
              </div>

              <div>
                <strong>03</strong>
                <span>Building & Creating</span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ==============================
          SKILLS
      ============================== */}
      {/* =========================================
    SKILLS & TECHNOLOGIES
========================================= */}

<section id="skills" className="skills-section">

  <div className="skills-header">

    <p className="skills-label">
      WHAT I WORK WITH
    </p>

    <h2>
      Skills <span>&</span> Technologies
    </h2>

    <p className="skills-subtitle">
      A comprehensive overview of my technical abilities and professional skills.
    </p>

  </div>


  {/* =========================================
      SKILL CARDS
  ========================================= */}

  <div className="skills-cards">


    {/* TECHNICAL SKILLS */}

    <div className="skill-card">

      <h3>
        💻 Technical Skills
      </h3>

      <div className="skill-item">

        <div className="skill-info">
          <span>Python</span>
          <span>90%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "90%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>Java</span>
          <span>85%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "85%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>C</span>
          <span>80%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "80%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>SQL</span>
          <span>85%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "85%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>HTML / CSS</span>
          <span>85%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "85%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>JavaScript</span>
          <span>75%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "75%" }}
          ></div>
        </div>

      </div>

    </div>


    {/* AI / ML & FRAMEWORKS */}

    <div className="skill-card">

      <h3>
        🤖 AI / ML & Frameworks
      </h3>

      <div className="skill-item">

        <div className="skill-info">
          <span>Machine Learning</span>
          <span>85%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "85%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>Random Forest</span>
          <span>85%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "85%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>Bootstrap</span>
          <span>80%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "80%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>Streamlit</span>
          <span>80%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "80%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>Pandas</span>
          <span>85%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "85%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>NumPy</span>
          <span>85%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "85%" }}
          ></div>
        </div>

      </div>

    </div>


    {/* SOFT SKILLS */}

    <div className="skill-card">

      <h3>
        🎯 Soft Skills
      </h3>

      <div className="skill-item">

        <div className="skill-info">
          <span>Problem Solving</span>
          <span>90%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "90%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>Communication</span>
          <span>85%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "85%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>Adaptability</span>
          <span>90%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "90%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>Teamwork</span>
          <span>85%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "85%" }}
          ></div>
        </div>

      </div>


      <div className="skill-item">

        <div className="skill-info">
          <span>Time Management</span>
          <span>80%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "80%" }}
          ></div>
        </div>

      </div>

    </div>

  </div>


  {/* =========================================
      SKILL TAGS
  ========================================= */}

  <div className="skill-tags">

    <span>Python</span>
    <span>Java</span>
    <span>C</span>
    <span>SQL</span>
    <span>HTML / CSS</span>
    <span>JavaScript</span>
    <span>Machine Learning</span>
    <span>Random Forest</span>
    <span>Bootstrap</span>
    <span>Streamlit</span>

  </div>

</section>


      {/* ==============================
          PROJECTS
      ============================== */}
      <section id="projects" className="projects-section">

  <div className="projects-heading">

    <p className="section-label">
      MY WORK
    </p>

    <h2>
      Featured <span>Projects</span>
    </h2>

    <p className="projects-subtitle">
      Showcasing my technical skills, problem-solving abilities
      and experience in building practical software solutions.
    </p>

  </div>


  <div className="projects-grid">

    {projects.map((project, index) => (

      <div className="project-card" key={index}>

        {/* Project Icon */}

        <div className="project-icon">
          {project.icon}
        </div>


        {/* Project Title */}

        <h3>
          {project.title}
        </h3>


        {/* Project Description */}

        <p className="project-description">
          {project.description}
        </p>


        {/* Key Features */}

        <div className="project-features">

          <h4>
            Key Features:
          </h4>

          <ul>

            {project.features.map((feature, featureIndex) => (

              <li key={featureIndex}>
                {feature}
              </li>

            ))}

          </ul>

        </div>


        {/* Technologies */}

        <div className="project-technologies">

          {project.technologies.map((technology, techIndex) => (

            <span key={techIndex}>
              {technology}
            </span>

          ))}

        </div>

      </div>

    ))}

  </div>

</section>




      {/* ==============================
          CERTIFICATIONS
      ============================== */}
      


      {/* ==============================
          CONTACT
      ============================== */}
      {/* =========================================
    CONTACT SECTION
========================================= */}

<section id="contact" className="contact-section">

  {/* CONTACT HEADER */}

  <div className="contact-header">

    <p className="contact-label">
      GET IN TOUCH
    </p>

    <h2>
      Let's <span>Connect</span>
    </h2>

    <p className="contact-subtitle">
      I'd love to hear from you. Whether you have a question,
      a project idea, or simply want to connect, feel free to
      reach out.
    </p>

  </div>


  {/* CONTACT CONTENT */}

  <div className="contact-container">


    {/* =========================================
        SEND MESSAGE
    ========================================= */}

    <div className="contact-form-card">

      <h3>Send Me a Message</h3>

      <form>

        <div className="form-group">

          <label htmlFor="name">
            Your Name
          </label>

          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
          />

        </div>


        <div className="form-group">

          <label htmlFor="email">
            Email Address
          </label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
          />

        </div>


        <div className="form-group">

          <label htmlFor="message">
            Message
          </label>

          <textarea
            id="message"
            name="message"
            rows="6"
            placeholder="Write your message..."
          ></textarea>

        </div>


        <button
          type="button"
          className="send-message-btn"
        >
          Send Message
        </button>

      </form>

    </div>


    {/* =========================================
        GET IN TOUCH
    ========================================= */}

    <div className="contact-info-card">

      <h3>Get In Touch</h3>

      <p className="contact-info-intro">
        I'm always open to discussing new opportunities,
        interesting projects, or potential collaborations.
      </p>


      {/* EMAIL */}

      <div className="contact-info-item">

        <div className="contact-icon">
          ✉
        </div>

        <div>
          <h4>Email</h4>

          <a href="mailto:vamsivendra425@gmail.com">
            vamsivendra425@gmail.com
          </a>
        </div>

      </div>


      {/* PHONE */}

      <div className="contact-info-item">

        <div className="contact-icon">
          ☎
        </div>

        <div>
          <h4>Phone</h4>

          <a href="tel:+91 9398827388">
            +91 9398827388
          </a>
        </div>

      </div>


      {/* LINKEDIN */}

      <div className="contact-info-item">

        <div className="contact-icon">
          in
        </div>

        <div>
          <h4>LinkedIn</h4>

          <a
          href="https://www.linkedin.com/in/vendra-sasi-sarad-vamsi"
          target="_blank"
          rel="noreferrer"
          >
            www.linkedin.com/in/vendra-sasi-sarad-vamsi
          </a>
        </div>

      </div>


      {/* GITHUB */}

      <div className="contact-info-item">

        <div className="contact-icon">
          Git
        </div>

        <div>
          <h4>GitHub</h4>

          <a
            href="https://github.com/Saradvamsi"
            target="_blank"
            rel="noreferrer"
          >
            https://github.com/Saradvamsi
          </a>
        </div>

      </div>


      {/* LOCATION */}

      <div className="contact-info-item">

        <div className="contact-icon">
          📍
        </div>

        <div>
          <h4>Location</h4>

          <p>
            India
          </p>
        </div>

      </div>


      {/* STATUS */}

      <div className="availability-box">

        <span className="status-dot"></span>

        <div>
          <h4>Current Status</h4>

          <p>
            Open to opportunities and collaborations
          </p>
        </div>

      </div>

    </div>

  </div>

</section>

    </div>
  );
}

export default App;