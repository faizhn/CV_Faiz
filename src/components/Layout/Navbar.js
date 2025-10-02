import React, { useState } from "react";
import { Link } from "react-scroll";
import styles from "./Navbar.module.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {menuOpen && <div className={styles.overlay} onClick={closeMenu}></div>}

      <div
        className={styles.menuToggle}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <nav className={`${styles.navbar} ${menuOpen ? styles.open : ""}`}>
        <div className={styles.logo}>Curriculum Vitae</div>

        <ul className={styles.navLinks}>
          <li>
            <Link to="hero" smooth duration={600} spy offset={-70} activeClass={styles.active} onClick={closeMenu}>Home</Link>
          </li>
          <li>
            <Link to="about" smooth duration={600} spy offset={-70} activeClass={styles.active} onClick={closeMenu}>About</Link>
          </li>
          <li>
            <Link to="skills" smooth duration={600} spy offset={-70} activeClass={styles.active} onClick={closeMenu}>Skills</Link>
          </li>
          <li>
            <Link to="experience" smooth duration={600} spy offset={-70} activeClass={styles.active} onClick={closeMenu}>Experience</Link>
          </li>
          <li>
            <Link to="education" smooth duration={600} spy offset={-70} activeClass={styles.active} onClick={closeMenu}>Education</Link>
          </li>
          <li>
            <Link to="projects" smooth duration={600} spy offset={-70} activeClass={styles.active} onClick={closeMenu}>Projects</Link>
          </li>
          <li>
            <Link to="contact" smooth duration={600} spy offset={-70} activeClass={styles.active} onClick={closeMenu}>Contact</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
