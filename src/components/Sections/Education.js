import React from "react";
import styles from "./Education.module.css";

function Education() {
  const educationHistory = [
    {
      degree: "D3 Teknik Komputer",
      school: "Politeknik Negeri Jember",
      year: "2021 - 2024",
    },
    {
      degree: "Teknik Komputer dan Jaringan",
      school: "SMKN 5 Jember",
      year: "2018 - 2021",
    },
  ];

  return (
    <section id="education" className={styles.education}>
      <div className={styles.container}>
        <h2>Riwayat Pendidikan</h2>
        <div className={styles.educationGrid}>
          {educationHistory.map((edu, i) => (
            <div key={i} className={styles.educationCard}>
              <div className={styles.iconWrapper}>
                <div className={styles.icon}></div>
              </div>
              <div className={styles.details}>
                <h3>{edu.degree}</h3>
                <p className={styles.school}>{edu.school}</p>
                <p className={styles.year}>{edu.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;