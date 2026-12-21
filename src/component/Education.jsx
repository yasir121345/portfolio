

import styles from "../styles/Education.module.css";

function Education() {

  const education = [
    {
      degree: "B.Tech",
      field: "Computer Science Engineering",
      college: "Delhi Institute Of Technology and Management"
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

          </div>
        ))}
      </div>

    </section>
  );
}

export default Education;
