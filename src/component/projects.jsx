

import React from "react";
import styles from "../styles/project.module.css";

function Projects() {

  const projects = [
    {
      title: "User Management System",
      description:
        "A React application to manage users with add, edit, delete and view functionality.",
      technologies: ["React JS", "CSS", "JavaScript", "Axios"]
    },
    {
      title: "Project Two",
      description:
        "Add a short description of your second project here.",
      technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
      title: "Project Three",
      description:
        "Add a short description of your third project here.",
      technologies: ["React JS", "CSS"]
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

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;
