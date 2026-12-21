

import React from 'react';
import style from '../styles/Navbar.module.css';

function Navbar() {
  return (
    <nav className={style.navbar}>

      <div className={style.logo}>
        Mohammad Yasir<span>.</span>
      </div>

      <ul className={style.navlinks}>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <a href="#contact" className={style.hirebtn}>
        Hire Me
      </a>

    </nav>
  );
}

export default Navbar;
