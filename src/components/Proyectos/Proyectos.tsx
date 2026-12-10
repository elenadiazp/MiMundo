
"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Proyectos.module.css";

gsap.registerPlugin(ScrollTrigger);

const proyectos = [
    {
        nombre: "Proyecto EuroExplorer",
        descripcion: "Diseño y desarrollo de una web para TFG.",
        imagen: "/proyectos/euroexplorer.png",
        tecnologias: ["SpringBoot", "Java", "SQL"],
    },
    {
        nombre: "Proyecto Creativo",
        descripcion: "Una web visual para presentar ideas y proyectos.",
        imagen: "/proyectos/fragmentos.png",
        tecnologias: ["HTML", "CSS", "JavaScript"],
    },
    {
        nombre: "Proyecto Digital",
        descripcion: "Diseño de una experiencia digital interactiva.",
        imagen: "/proyectos/angelyemi.png",
        tecnologias: ["React", "JavaScript", "CSS"],
    },
    {
        nombre: "Proyecto Final",
        descripcion: "Una propuesta web con identidad propia.",
        imagen: "/proyectos/magia.png",
        tecnologias: ["Next.js", "React"],
    },
];

export default function Proyectos() {
    const sectionRef = useRef<HTMLElement>(null);
    const slidesRef = useRef<(HTMLElement | null)[]>([]);
    const progressRef = useRef<HTMLDivElement>(null);
    

    const [activo, setActivo] = useState(0);

    useLayoutEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();

            // ANIMACIÓN DESKTOP
            mm.add("(min-width: 769px)", () => {
                const slides = slidesRef.current;

                gsap.set(slides, {
                    autoAlpha: 0,
                    x: 100,
                    scale: 0.96,
                });

                gsap.set(slides[0], {
                    autoAlpha: 1,
                    x: 0,
                    scale: 1,
                });

                const timeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: section,
                        start: "top top",
                        end: `+=${(proyectos.length - 1) * 100}%`,
                        pin: true,
                        scrub: 1,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                    },
                });

                for (let i = 1; i < slides.length; i++) {
                    timeline.to(
                        slides[i - 1],
                        {
                            autoAlpha: 0,
                            x: -100,
                            scale: 0.96,
                            duration: 1,
                        },
                        i - 1
                    );

                    timeline.to(
                        slides[i],
                        {
                            autoAlpha: 1,
                            x: 0,
                            scale: 1,
                            duration: 1,
                        },
                        i - 1
                    );
                }

                timeline.eventCallback("onUpdate", () => {
                    const index = Math.min(
                        proyectos.length - 1,
                        Math.floor(
                            timeline.progress() * proyectos.length
                        )
                    );

                    setActivo(index);
                });

                return () => {
                    timeline.scrollTrigger?.kill();
                    timeline.kill();
                };
            });

            // MÓVIL: PROYECTOS EN VERTICAL
            mm.add("(max-width: 768px)", () => {
                gsap.set(slidesRef.current, {
                    clearProps: "all",
                });
            });

            return () => mm.revert();
        }, section);

        return () => ctx.revert();
    }, []);

    return (
        <section
            className={styles.proyectos}
            ref={sectionRef}
        >
            {/* COLUMNA IZQUIERDA */}
            <div className={styles.info}>

                <span className={styles.marca}>
                    MI MUNDO
                </span>

                <h2>
                    Mis webs <span>y</span>
                    <br />
                    proyectos.
                </h2>

                <p>
                    Me encanta transformar ideas en experiencias
                    digitales. Estas son algunas de las webs
                    que he diseñado y desarrollado.
                </p>

                <div className={styles.etiquetas}>
                    <span>WEB</span>
                    <span>DISEÑO</span>
                    <span>DESARROLLO</span>
                </div>

                <div className={styles.stack}>
                    <span>TECNOLOGÍAS</span>

                    <div>
                        {["HTML", "CSS", "JavaScript", "React", "Next.js"].map(
                            (tech) => (
                                <span key={tech}>{tech}</span>
                            )
                        )}
                    </div>
                </div>

            </div>

            {/* COLUMNA DERECHA */}
            <div className={styles.carrusel}>
                        
                {proyectos.map((proyecto, index) => (
                    <article
                        key={proyecto.nombre}
                        className={styles.proyecto}
                        ref={(element) => {
                            if (element) {
                                slidesRef.current[index] = element;
                            }
                        }}
                    >
                        <div className={styles.imagen}>
                            <Image
                                src={proyecto.imagen}
                                alt={proyecto.nombre}
                                width={1600}
                                height={1000}
                                priority={index === 0}
                            />
                        </div>

                        <div className={styles.detalles}>
                            <div>
                                <h3>{proyecto.nombre}</h3>
                                <p>{proyecto.descripcion}</p>
                            </div>

                            <div className={styles.tecnologias}>
                                {proyecto.tecnologias.map((tech) => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>
                        </div>
                    </article>
                ))}

                {/* CONTADOR */}
                <div className={styles.navegacion}>
                    <span>
                        {String(activo + 1).padStart(2, "0")}
                        {" / "}
                        {String(proyectos.length).padStart(2, "0")}
                    </span>

                    <div className={styles.linea}>
                        <div
                            ref={progressRef}
                            className={styles.lineaActiva}
                            style={{
                                transform: `scaleX(${(activo + 1) / proyectos.length})`,
                            }}
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}
