import React from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.brand}>
          Hospital Management System
        </Link>
        <div className={styles.navLinks}>
          <Link to="/patients" className={styles.link}>Patients</Link>
          <Link to="/doctors" className={styles.link}>Doctors</Link>
          <Link to="/appointments" className={styles.link}>Appointments</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
