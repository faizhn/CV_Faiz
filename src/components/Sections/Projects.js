import React from "react";
import styles from "./Projects.module.css";

const projectsData = [
  {
    title: "Platform Crowdfunding Blockchain",
    description:
      "Proyek tugas akhir yang mengimplementasikan smart contract untuk sistem crowdfunding yang transparan dan aman, dibangun di atas teknologi blockchain.",
    tags: ["Blockchain", "Smart Contract", "Solidity", "React"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Website Portofolio Pribadi",
    description:
      "Website CV pribadi yang ada saat ini. Dibangun sepenuhnya dengan React dan CSS Modules untuk menunjukkan keahlian dalam pengembangan web modern.",
    tags: ["React", "CSS Modules", "Flexbox", "Grid"],
    liveUrl: "#",
    repoUrl: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <h2>Proyek Saya</h2>
        <div className={styles.projectGrid}>
          {projectsData.map((project, index) => (
            <div key={index} className={styles.projectCard}>
              <div className={styles.cardContent}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className={styles.tags}>
                  {project.tags.map((tag, i) => (
                    <span key={i} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className={styles.links}>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                    GitHub Repo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;