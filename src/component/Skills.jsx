

import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaBootstrap,
    FaGitAlt,
    FaGithub,
    FaNodeJs
} from 'react-icons/fa';

import {
    SiRedux,
    SiMongodb,
    SiMysql,
    SiExpress
} from 'react-icons/si';

import styles from "../styles/Skills.module.css";

function Skills() {

    const skillCategories = [
        {
            title: "Frontend Development",
            skills: [
                { name: "HTML5", icon: <FaHtml5 />, color: "#E34F26" },
                { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6" },
                { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E" },
                { name: "React JS", icon: <FaReact />, color: "#61DAFB" },
                { name: "Redux", icon: <SiRedux />, color: "#764ABC" },
                { name: "Bootstrap", icon: <FaBootstrap />, color: "#7952B3" }
            ]
        },

        {
            title: "Backend & Database",
            skills: [
                { name: "Node JS", icon: <FaNodeJs />, color: "#339933" },
                { name: "Express JS", icon: <SiExpress />, color: "var(--skill-express)" },
                { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
                { name: "MySQL", icon: <SiMysql />, color: "#4479A1" }
            ]
        },

        {
            title: "Tools & Technologies",
            skills: [
                { name: "Git", icon: <FaGitAlt />, color: "#F05032" },
                { name: "GitHub", icon: <FaGithub />, color: "var(--skill-github)" }
            ]
        }
    ];

    return (
        <section className={styles.skills} id="skills">

            <div className={styles.skillsheading}>
                <p>MY TECHNICAL KNOWLEDGE</p>
                <h2>My <span>Skills</span></h2>
                <h4>Technologies I work with</h4>
            </div>

            <div className={styles.skillscontainer}>

                {skillCategories.map((category, index) => (

                    <div className={styles.skillcategory} key={index}>

                        <h3>{category.title}</h3>

                        <div className={styles.skilllist}>

                            {category.skills.map((skill, i) => (

                                <div
                                    className={styles.skillcard}
                                    key={i}
                                    style={{ "--skill-color": skill.color }}
                                >

                                    <div className={styles.skillWatermark} aria-hidden="true">
                                        {skill.icon}
                                    </div>

                                    <div className={styles.skillicon} style={{ color: skill.color }}>
                                        {skill.icon}
                                    </div>

                                    <p>{skill.name}</p>

                                </div>

                            ))}

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default Skills;
