import React from "react";
import Button from "../UI/Button";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.imageWrapper}>
          <img src="/profile.jpeg" alt="Profile" className={styles.photo} />
        </div>

        <div className={styles.info}>
          <h1>
            <span className={styles.firstName}>MUHAMMAD</span>{" "}
            <span className={styles.lastName}>FAIZ ZAIN HABIBI</span>
          </h1>
          <p className={styles.subtitle}>
            Mahasiswa Teknik Komputer | Network Engineer | Blockchain Enthusiast
          </p>
          <p className={styles.description}>
            Saya memiliki pengalaman di bidang Jaringan, Web Development, dan Blockchain.
            Aktif mengembangkan kemampuan dalam teknologi terbaru serta memiliki
            pengalaman magang di PT. Gasatek dan PT. Megadata. 
          </p>
          <div className={styles.actions}>
            <Button text="Lihat Proyek" onClick={() => window.location.href="#projects"} />
            <Button text="Hubungi Saya" onClick={() => window.location.href="#contact"} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
