

import React from 'react';
import styles from '../styles/Home.module.css';

function Home() {
  return (
    <section className={styles.home}>

      {/* Left Content */}

      <div className={styles.homeContent}>

        <p className={styles.intro}>HELLO, I'M</p>

        <h1>
          Mohammad Yasir
        </h1>

        <h2>
          I'm a <span>Software Developer</span>
        </h2>

        <p className={styles.description}>
          I am a final-year B.Tech Computer Science student
          passionate about building modern, responsive and
          user-friendly web applications.
        </p>

        <div className={styles.homebuttons}>
          <a href="#projects" className={`${styles.btn} ${styles["primary-btn"]}`}>
            View My Work
          </a>

          <a href="#contact" className={`${styles.btn} ${styles["secondary-btn"]}`}>
            Contact Me
          </a>
        </div>

        <div className={styles["social-links"]}>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>

      </div>

      {/* Right Image */}

      <div className={styles["home-image"]}>

        <div className={styles["image-circle"]}>
          <img src="/profile.png" alt="Mohammad Yasir" />
        </div>

      </div>

    </section>
  );
}

export default Home;
