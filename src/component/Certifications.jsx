

import styles from "../styles/Certifications.module.css";

function Certificates() {

  const certificates = [];

  if (certificates.length === 0) {
    return null;
  }

  return (
    <section className={styles.certificates} id="certificates">

      <div className={styles.certificatesheading}>
        <p>MY ACHIEVEMENTS</p>
        <h2>Certificates & <span>Achievements</span></h2>
        <h4>Learning and growing every day</h4>
      </div>

      <div className={styles.certificatescontainer}>
        {certificates.map((item, index) => (
          <div className={styles.certificateCard} key={index}>

            <h3>{item.title}</h3>
            <h4>{item.platform}</h4>
            <p>{item.description}</p>
            <span>{item.year}</span>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Certificates;
