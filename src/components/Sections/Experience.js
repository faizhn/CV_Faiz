import React from "react";
import styles from "./Experience.module.css";

function Experience() {
  const experiences = [
    {
      title: "Proyek Tugas Akhir",
      period: "Februari 2024 - Juni 2024",
      role: "Penerapan Teknologi Blockchain Dengan Smart Contract Dalam Sistem Crowdfunding",
      tasks: [
        "Menggunakan teknologi blockchain menciptakan platform crowdfunding yang aman dan transparan.",
        "Smart contract berperan sebagai perjanjian digital yang otomatis menjalankan kesepakatan antara donor/investor dan penerima dana.",
      ],
    },
    {
      title: "Magang di PT. MEGADATA",
      period: "September 2023 - Januari 2024",
      role: "NOC (Network Operations Center)",
      tasks: [
        "Memantau jaringan secara real-time.",
        "Mendeteksi dan menyelesaikan masalah.",
        "Melakukan pemeliharaan untuk menjaga performa sistem IT.",
        "Koordinasi dengan tim teknis dan menyusun laporan insiden jaringan.",
      ],
    },
    {
      title: "Magang di PT. GASATEK",
      period: "Desember 2019 - Mei 2020",
      role: "Teknisi",
      tasks: [
        "Memasang, mengkonfigurasi, dan memelihara perangkat jaringan.",
        "Menangani gangguan koneksi dan memberikan dukungan teknis.",
        "Memastikan layanan internet berjalan lancar.",
      ],
    },
  ];

  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.container}>
        <h2>Pengalaman & Proyek Terakhir</h2>
        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <div key={i} className={styles.timelineItem}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <div className={styles.header}>
                  <h3>{exp.title}</h3>
                  <span className={styles.period}>{exp.period}</span>
                </div>
                <p className={styles.role}>{exp.role}</p>
                <ul>
                  {exp.tasks.map((task, j) => (
                    <li key={j}>{task}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;