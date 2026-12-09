
import styles from "./Inicio.module.css";
import Image from "next/image";

export default function Inicio() {
    return (
        <section className={styles.inicio}>

            <div className={styles.fondo}>
                <h1>Tu mundo</h1>
                <h2>Tu magia</h2>

                <p>
                    Un mundo para experimentar,
                    crear y dar vida a ideas.
                </p>
            </div>

            <div className={styles.img}>
                <Image
                    className={styles.mago}
                    src="/mago.png"
                    alt="Mago de Mi Mundo"
                    width={800}
                    height={600}
                    priority
                />
            </div>

        </section>
    );
}
