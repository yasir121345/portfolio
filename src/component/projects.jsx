

import styles from "../styles/Project.module.css";

function Projects() {

  const projects = [
    {
      title: "Personal Portfolio",
      description:
        "A responsive portfolio website built with React and Vite to present my background, skills, and work.",
      technologies: ["React", "Vite", "CSS Modules"],
      url: "https://github.com/yasir121345/portfolio"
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
          <div className={styles.projectcard} key={index}>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className={styles.projecttechnologies}>
              {project.technologies.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            <a
              className={styles.projectLink}
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              View source
            </a>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;
