

import styles from "../styles/Project.module.css";

function Projects() {

  const projects = [
    {
      title: "Personal Portfolio",
      description:
        "A responsive portfolio website built with React and Vite to present my background, skills, and work.",
      technologies: ["React", "Vite", "CSS Modules"],
      url: "https://github.com/yasir121345/portfolio",
      liveUrl: "https://yasir121345.github.io/portfolio/",
      theme: "portfolio"
    },
    {
      title: "My Projects",
      description:
        "A collection of React mini-projects featuring Users and Products pages, with product management and browser-based data storage.",
      technologies: ["React", "Vite", "React Router", "JSON Server"],
      url: "https://github.com/yasir121345/myProjects",
      liveUrl: "https://yasir121345.github.io/myProjects/",
      theme: "collection"
    },
    {
      title: "Counter App",
      description:
        "A simple interactive counter with increase, decrease, and reset controls.",
      technologies: ["React", "useState"],
      url: "https://github.com/yasir121345/myProjects",
      liveUrl: "https://yasir121345.github.io/myProjects/#/counter",
      theme: "counter"
    },
    {
      title: "Product Shop",
      description:
        "A product management app to add, browse, edit, and delete products with details like price and rating.",
      technologies: ["React", "CRUD", "React Router"],
      url: "https://github.com/yasir121345/myProjects",
      liveUrl: "https://yasir121345.github.io/myProjects/#/products",
      theme: "products"
    },
    {
      title: "Users Dashboard",
      description:
        "A dashboard for creating and managing a user list, with browser-based data storage on the live site.",
      technologies: ["React", "CRUD", "React Router"],
      url: "https://github.com/yasir121345/myProjects",
      liveUrl: "https://yasir121345.github.io/myProjects/#/users",
      theme: "users"
    },
    {
      title: "Student Management System",
      description:
        "A responsive student-record app with dashboard statistics, searchable and filterable lists, and student record management.",
      technologies: ["React", "Vite", "Bootstrap", "LocalStorage"],
      url: "https://github.com/yasir121345/Student_Management_System",
      theme: "students"
    }
  ];

  return (
    <section className={styles.projects} id="projects">

      <div className={styles.projectsheading}>
        <p>MY WORK</p>
        <h2>My <span>Projects</span></h2>
        <h4>Some things I've built</h4>
      </div>

      <div className={styles.projectscontainer}>

        {projects.map((project, index) => (
          <div className={styles.projectcard} data-project={project.theme} key={index}>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className={styles.projecttechnologies}>
              {project.technologies.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            <div className={styles.projectLinks}>
              <a
                className={styles.projectLink}
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                View source
              </a>
              {project.liveUrl && (
                <a
                  className={styles.projectLink}
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live demo
                </a>
              )}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;
