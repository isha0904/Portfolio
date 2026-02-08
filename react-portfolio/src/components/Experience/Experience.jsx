import React from "react";
import styles from "./Experience.module.css";
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import { getImageUrl } from "../../utils";

export const Experience = () => {
  return (
    <section className={styles.container} id="experience">
      <h2 className={styles.title}>Experience</h2>

      <div className={styles.mainBlock}>
        <div className={styles.content}>
          <ul className={styles.history}>
            {history.map((historyItem, id) => {
              return (
                <li key={id} className={styles.historyItem}>
                  <img
                    src={getImageUrl("history", historyItem.imageSrc)}
                    alt={`${historyItem.organisation} Logo`}
                    className={styles.companyLogo}
                  />

                  <div className={styles.historyItemDetails}>
                    <div className={styles.historyHeader}>
                      <div>
                        <h3>{historyItem.name}</h3>
                        <h4>{historyItem.organisation}</h4>
                      </div>

                      <p className={styles.duration}>
                        {historyItem.startDate} - {historyItem.endDate}
                      </p>
                    </div>

                    <ul>
                      {historyItem.experiences.map((experience, id) => {
                        return <li key={id}>{experience}</li>;
                      })}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className={styles.skillsSection}>
            {skills.map((skillGroup, id) => (
              <div key={id} className={styles.skillGroup}>
                <h3 className={styles.skillCategory}>{skillGroup.category}</h3>

                <ul className={styles.skillList}>
                  {skillGroup.items.map((item, index) => (
                    <li key={index} className={styles.skillItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
