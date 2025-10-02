import React from "react";
import styles from "./Contact.module.css";

function Contact() {
  const socialLinks = [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/muhammad-faiz-zain-habibi-946284322" },
    { name: "GitHub", url: "#" },
    { name: "Email", url: "mailto:mf42062@gmail.com" },
  ];

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.contactInfo}>
          <h2>Hubungi Saya</h2>
          <p>
            Punya pertanyaan atau tertarik untuk bekerja sama? Jangan ragu untuk menghubungi saya melalui formulir di samping atau melalui tautan di bawah ini.
          </p>
          <div className={styles.socialLinks}>
            {socialLinks.map((link, index) => (
              <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className={styles.contactForm}>
          <form action="#" method="POST">
            <div className={styles.formGroup}>
              <label htmlFor="name">Nama</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="message">Pesan</label>
              <textarea id="message" name="message" rows="5" required></textarea>
            </div>
            <button type="submit" className={styles.submitButton}>Kirim Pesan</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;