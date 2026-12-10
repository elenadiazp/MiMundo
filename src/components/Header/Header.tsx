
"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Header.module.css";


export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
       

        {/* Logo */}
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          Mi Mundo
        </Link>
        

        {/* Botón hamburguesa */}
        <button
          className={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navegación */}
        <nav
          id="main-navigation"
          className={`${styles.nav} ${
            menuOpen ? styles.navOpen : ""
          }`}
        >
          <Link href="/" onClick={closeMenu}>Inicio</Link>
          <Link href="/about" onClick={closeMenu}>Sobre mí</Link>
          <Link href="/projects" onClick={closeMenu}>Proyectos</Link>
          <Link href="/contact" onClick={closeMenu}>Contacto</Link>
        </nav>

      </div>
    </header>
  );
}
