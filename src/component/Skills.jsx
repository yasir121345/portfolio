

import React from 'react';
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
                { name: "HTML5", icon: <FaHtml5 /> },
                { name: "CSS3", icon: <FaCss3Alt /> },
                { name: "JavaScript", icon: <FaJs /> },
                { name: "React JS", icon: <FaReact /> },
                { name: "Redux", icon: <SiRedux /> },
                { name: "Bootstrap", icon: <FaBootstrap /> }
            ]
        },

        {
            title: "Backend & Database",
            skills: [
                { name: "Node JS", icon: <FaNodeJs /> },
                { name: "Express JS", icon: <SiExpress /> },
                { name: "MongoDB", icon: <SiMongodb /> },
                { name: "MySQL", icon: <SiMysql /> }
            ]
        },

        {
            title: "Tools & Technologies",
            skills: [
                { name: "Git", icon: <FaGitAlt /> },
                { name: "GitHub", icon: <FaGithub /> }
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

                                <div className={styles.skillcard} key={i}>

                                    <div className={styles.skillicon}>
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
