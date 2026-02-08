import React from "react";

import styles from "./About.module.css";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About</h2>
      <div className={styles.content}>
        <img
          src={getImageUrl("about", "frames.png")}
          alt="Me sitting with a Laptop."
          className={styles.aboutImage}
        />
        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <div className={styles.aboutItemText}>
              <h3>About Me</h3>
              <ul className={styles.aboutList}>
                <li>
                  Final year B.Tech Computer Engineering student (CGPA: 8.42)
                  with Honors in Data Science & Machine Learning at MKSSS's
                  Cummins College of Engineering for Women, Pune.
                </li>
                <li>
                  Strong interest in building real world software through
                  problem solving and hands-on development.
                </li>
              </ul>
            </div>
          </li>

          <li className={styles.aboutItem}>
            <div className={styles.aboutItemText}>
              <h3>Achievements</h3>
              <ul className={styles.aboutList}>
                <li>
                  Winner of Synapse 2.0 ML Hackathon (AICVS x GDG) for an NLP
                  translation system.
                </li>
                <li>
                  Top 10 finalist at DSA Craft Hackathon sponsered by BNY
                  Mellon.
                </li>
                <li>
                  Selected among Top 50 students in Citi Bridge Program 2025.
                </li>
                <li>Graduated from Adobe Career Academy (2024) program.</li>
              </ul>
            </div>
          </li>

          <li className={styles.aboutItem}>
            <div className={styles.aboutItemText}>
              <h3>Leadership & Volunteering</h3>
              <ul className={styles.aboutList}>
                <li>
                  General Secretary at Yerwada Club, Bhumi Pune (NGO) and
                  recipient of the Bhumi's Gem Award as City PR Lead.
                </li>
                <li>
                  Led 5+ events and engaged 100+ volunteers through PR and
                  community initiatives.
                </li>
                <li>
                  PR and Design Team Lead for the Math Club and Student
                  Representative at SWE, Cummins College.
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};
