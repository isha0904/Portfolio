import React from "react";
import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Isha</h1>
        <p className={styles.description}>
          I'm a eager learner pursuing B.Tech Degree in Computer Engineering.
        </p>
        <a
          href="mailto:baviskarisha2194@gmail.com"
          className={styles.contactBtn}
        >
          Contact Me
        </a>
      </div>
      <img
        src={getImageUrl("hero", "ishacircleimg.png")}
        alt="Hero Image of Me."
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
