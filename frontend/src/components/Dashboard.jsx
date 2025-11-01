import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Dashboard.module.css";

function Dashboard() {
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    appointments: 0,
  });

  useEffect(() => {
    // Fetch all counts in parallel
    const fetchStats = async () => {
      try {
        const [patientsRes, doctorsRes, appointmentsRes] = await Promise.all([
          axios.get("http://localhost:5000/api/patients"),
          axios.get("http://localhost:5000/api/doctors"),
          axios.get("http://localhost:5000/api/appointments"),
        ]);

        setStats({
          patients: patientsRes.data.length,
          doctors: doctorsRes.data.length,
          appointments: appointmentsRes.data.length,
        });
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>🏥 Hospital Management Dashboard</h1>
      <div className={styles.cards}>
        <div className={`${styles.card} ${styles.patients}`}>
          <h3>Patients</h3>
          <p>{stats.patients}</p>
        </div>
        <div className={`${styles.card} ${styles.doctors}`}>
          <h3>Doctors</h3>
          <p>{stats.doctors}</p>
        </div>
        <div className={`${styles.card} ${styles.appointments}`}>
          <h3>Appointments</h3>
          <p>{stats.appointments}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
