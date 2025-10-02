import React from "react";
import styles from "./Card.module.css";

function Card({ title, description, children }) {
  return (
    <div className={styles.card}>
      <h3>{title}</h3>
      <p>{description}</p>
      {children}
    </div>
  );
}

export default Card;
