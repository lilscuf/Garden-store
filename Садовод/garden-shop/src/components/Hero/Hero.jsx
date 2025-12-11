import React from "react";
import styles from "./Hero.module.css";
import Button from "../UI/Button/Button";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Green products for your healthy garden
        </h1>
        <Button size="large">Check Out</Button>
      </div>
    </section>
  );
}