

import React from 'react';
import styles from '../styles/About.module.css';

function About() {
  return (
    <section id="about" className={styles.about}>

      <div className={styles.heading}>
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className={styles.aboutcontainer}>

        <div className={styles.aboutcontent}>

          <h3>I'm Mohammad Yasir</h3>

          <h4>Computer Science Engineering Student</h4>

          <p>
            I am a final-year B.Tech student specializing in
            Computer Science Engineering. I have a strong
            interest in web development and enjoy creating
            modern and responsive websites.
          </p>

          <p>
            I am currently improving my skills in HTML, CSS,
            JavaScript and React. I enjoy learning new
            technologies, solving problems and building
            real-world projects.
          </p>

          <p>
            My goal is to start my professional career as a
            Software Developer and contribute to meaningful
            projects while continuously improving my skills.
          </p>

          <a href="#contact" className={styles.aboutbtn}>
            Let's Connect
          </a>

        </div>

        <div className={styles.aboutcards}>

          <div className={styles.cardinfo}>
            <h3>B.Tech</h3>
            <p>Degree</p>
          </div>

          <div className={styles.infocard}>
            <h3>CSE</h3>
            <p>Branch</p>
          </div>

          <div className={styles.infocard}>
            <h3>2027</h3>
            <p>Graduation Year</p>
          </div>

          <div className={styles.infocard}>
            <h3>Fresher</h3>
            <p>Professional Status</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
