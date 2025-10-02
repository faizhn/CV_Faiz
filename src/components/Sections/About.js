import React from "react";
import styles from "./About.module.css";

function About() {
  return (
    <section id="about" className={styles.about}>
      <h2>Profil</h2>
      <p>
        Nama saya Muhammad Faiz Zain Habibi, mahasiswa Politeknik Negeri Jember dengan minat yang besar pada teknologi. 
        Saya memiliki pengalaman magang di PT. Gasatek Jember sebagai Teknisi Jaringan dan PT. Megadata Jember sebagai staf NOC (Network Operation Center). 
        Saya juga telah menyelesaikan proyek Tugas Akhir dengan membuat platform Crowdfunding menggunakan teknologi Blockchain melalui Smart Contract. 
        Keahlian saya meliputi Microsoft Office, Digital Marketing, Blockchain, Web Servers, dan Website Development. 
        Saya selalu bersemangat dalam mengembangkan kemampuan dan pengetahuan di bidang teknologi.
      </p>
    </section>
  );
}

export default About;
