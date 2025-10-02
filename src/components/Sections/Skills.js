import React from "react";
import styles from "./Skills.module.css";

const skillsData = [
  { name: "React", level: "70%" },
  { name: "Blockchain & Smart Contract", level: "85%" },
  { name: "Networking", level: "90%" },
  { name: "Microsoft Office", level: "85%" },
  { name: "Digital Marketing", level: "95%" },
];

function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <h2>Keahlian Saya</h2>
      <div className={styles.barsContainer}>
        {skillsData.map((skill, index) => (
          <div key={index} className={styles.bar}>
            <div className={styles.info}>
              <span>{skill.name}</span>
              <span>{skill.level}</span>
            </div>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: skill.level }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;