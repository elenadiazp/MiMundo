
import styles from "./Cine.module.css";

export default function CineImperial() {
  return (
    <section className={styles.cineSection}>

      <video
        className={styles.cineVideo}
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/cine/cine.mp4" type="video/mp4" />
      </video>

      <div className={styles.cineOverlay}></div>

      <div className={styles.cineContent}>
        <span className={styles.cineSubtitle}>
          BLENDER 3D · SPECIAL PROJECT
        </span>

        <h2>CINE IMPERIAL</h2>

        <p>Una experiencia visual creada en 3D.</p>
      </div>

    </section>
  );
}
