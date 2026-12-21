

import {
  FaArrowRight,
  FaBootstrap,
  FaCode,
  FaCss3Alt,
  FaEnvelope,
  FaGithub,
  FaHtml5,
  FaJs,
  FaLinkedin,
  FaReact
} from 'react-icons/fa';
import { SiRedux } from 'react-icons/si';
import styles from '../styles/Home.module.css';

const featuredSkills = [
  { name: 'React', icon: <FaReact />, color: '#61DAFB' },
  { name: 'JavaScript', icon: <FaJs />, color: '#F7DF1E' },
  { name: 'CSS3', icon: <FaCss3Alt />, color: '#1572B6' },
  { name: 'HTML5', icon: <FaHtml5 />, color: '#E34F26' },
  { name: 'Bootstrap', icon: <FaBootstrap />, color: '#7952B3' },
  { name: 'Redux', icon: <SiRedux />, color: '#764ABC' }
];

function Home() {
  return (
    <section className={styles.home} id="home">
      <div className={styles.homeContent}>
        <p className={styles.introBadge}>
          <FaCode aria-hidden="true" />
          <span>B.Tech CSE Student</span>
        </p>

        <h1 className={styles.heroTitle}>
          <span className={styles.greeting}>Hi, I'm</span>
          <span className={styles.name}>Mohammad <span>Yasir</span></span>
        </h1>

        <div className={styles.roleLine}>
          <h2>Software / Full Stack Developer with AI</h2>
          <span aria-hidden="true" />
        </div>

        <p className={styles.description}>
          I am a B.Tech Computer Science Engineering student at Delhi
          Institute Of Technology and Management, passionate about building
          modern, responsive and user-friendly web applications.
        </p>

        <div className={styles.homebuttons}>
          <a href="#projects" className={`${styles.btn} ${styles["primary-btn"]}`}>
            Explore My Work <FaArrowRight aria-hidden="true" />
          </a>
          <a href="#contact" className={`${styles.btn} ${styles["secondary-btn"]}`}>
            <FaEnvelope aria-hidden="true" /> Contact Me
          </a>
        </div>

        <div className={styles.techStack} aria-label="Technologies">
          {featuredSkills.map((skill) => (
            <span
              className={styles.techIcon}
              key={skill.name}
              title={skill.name}
              aria-label={skill.name}
              style={{ color: skill.color }}
            >
              {skill.icon}
            </span>
          ))}
        </div>

        <div className={styles.socialLinks}>
          <a
            href="https://github.com/yasir121345"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <FaGithub aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/mohammad-yasir-337729338/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
          >
            <FaLinkedin aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className={styles["home-image"]}>
        <img
          className={styles.portrait}
          src={`${import.meta.env.BASE_URL}profile.png`}
          alt="Mohammad Yasir"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}

export default Home;
