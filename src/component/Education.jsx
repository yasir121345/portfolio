

import React from "react";
import styles from "../styles/Education.module.css";

function Education() {

  const education = [
    {
      degree: "B.Tech",
      field: "Computer Science Engineering",
      college: "Your College Name",
      year: "2024 - 2028"
    },
    {
      degree: "12th Standard",
      field: "Science",
      college: "Your School Name",
      year: "2021 - 2022"
    },
    {
      degree: "10th Standard",
      field: "General Education",
      college: "Your School Name",
      year: "2020"
    }
  ];

  return (
    <section className={styles.education} id="education">

      <div className={styles.educationheading}>
        <p>MY ACADEMIC JOURNEY</p>
        <h2>My <span>Education</span></h2>
        <h4>My educational background</h4>
      </div>

      <div className={styles.educationcontainer}>
        {education.map((item, index) => (
          <div className={styles.educationcard} key={index}>

            <h3>{item.degree}</h3>
            <h4>{item.field}</h4>
            <p>{item.college}</p>
            <span>{item.year}</span>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Education;
