import React from "react";

import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About</h2>
      <div className={styles.content}>
        <img
          src={getImageUrl("about", "aboutImage.png")}
          alt="Me sitting with a Laptop."
          className={styles.aboutImage}
        />
        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <img src={getImageUrl("about", "aiImg.png")} alt="AI" />
            <div className={styles.aboutItemText}>
              <h3>Artificial Intelligence and Machine Learning Enthusiast</h3>
              <p>
                I’m passionate about building intelligent systems that make
                technology more helpful, intuitive, and inclusive.
              </p>
            </div>
          </li>

          <li className={styles.aboutItem}>
            <img src={getImageUrl("about", "uiIcon.png")} alt="UI Icon" />
            <div className={styles.aboutItemText}>
              <h3>Full-Stack Explorer</h3>
              <p>
                I enjoy building end-to-end solutions—from managing data behind
                the scenes to creating clean, functional interfaces that bring
                ideas to life.
              </p>
            </div>
          </li>

          <li className={styles.aboutItem}>
            <img
              src={getImageUrl("about", "creative.png")}
              alt="Creative Icon"
            />
            <div className={styles.aboutItemText}>
              <h3>Creative and Changemaker</h3>
              <p>
                I love to explore new avenues, spread joy, and make a positive
                impact wherever possible.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};
