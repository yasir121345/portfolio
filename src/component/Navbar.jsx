

import { useState } from 'react';
import style from '../styles/Navbar.module.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={style.navbar}>

      <div className={style.logo}>
        Mohammad Yasir<span>.</span>
      </div>

      <button
        className={style.menuToggle}
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>

      <ul
        className={`${style.navlinks} ${menuOpen ? style.open : ''}`}
        id="primary-navigation"
      >
        <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
        <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
        <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
        <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
        <li><a href="#education" onClick={() => setMenuOpen(false)}>Education</a></li>
        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
      </ul>

      <a href="#contact" className={style.hirebtn}>
        Hire Me
      </a>

    </nav>
  );
}

export default Navbar;
