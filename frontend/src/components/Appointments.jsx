import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Appointments.module.css";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Scheduled");

  // Fetch all appointments
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/appointments")
      .then((res) => setAppointments(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Add appointment
  const handleAddAppointment = (e) => {
    e.preventDefault();
    if (!patientId || !doctorId || !date)
      return alert("Please fill all fields");

    axios
      .post("http://localhost:5000/api/appointments", {
        patient_id: patientId,
        doctor_id: doctorId,
        appointment_date: date,
        status,
      })
      .then((res) => {
        setAppointments([...appointments, res.data]);
        setPatientId("");
        setDoctorId("");
        setDate("");
        setStatus("Scheduled");
      })
      .catch((err) => console.error(err));
  };

  // Update appointment status
  const handleUpdateStatus = (id, newStatus) => {
    axios
      .put(`http://localhost:5000/api/appointments/${id}`, { status: newStatus })
      .then(() => {
        setAppointments(
          appointments.map((a) =>
            a.appointment_id === id ? { ...a, status: newStatus } : a
          )
        );
      })
      .catch((err) => console.error(err));
  };

  // Delete appointment
  const handleDeleteAppointment = (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      axios
        .delete(`http://localhost:5000/api/appointments/${id}`)
        .then(() =>
          setAppointments(
            appointments.filter((a) => a.appointment_id !== id)
          )
        )
        .catch((err) => console.error(err));
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Appointments</h2>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient ID</th>
              <th>Doctor ID</th>
              <th>Appointment Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length > 0 ? (
              appointments.map((a) => (
                <tr key={a.appointment_id}>
                  <td>{a.appointment_id}</td>
                  <td>{a.patient_id}</td>
                  <td>{a.doctor_id}</td>
                  <td>{a.appointment_date || "—"}</td>
                  <td>{a.status}</td>
                  <td>
                    <button
                      className={styles.editBtn}
                      onClick={() =>
                        handleUpdateStatus(a.appointment_id, "Completed")
                      }
                    >
                      Mark Completed
                    </button>
                    <button
                      className={styles.editBtn}
                      onClick={() =>
                        handleUpdateStatus(a.appointment_id, "Cancelled")
                      }
                    >
                      Cancel
                    </button>
                    <button
                      className={styles.deleteBtn}
                      onClick={() =>
                        handleDeleteAppointment(a.appointment_id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className={styles.noData}>
                  No appointments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <form onSubmit={handleAddAppointment} className={styles.form}>
        <h3>Book New Appointment</h3>
        <input
          type="number"
          placeholder="Patient ID"
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
        />
        <input
          type="number"
          placeholder="Doctor ID"
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
        />
        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <button type="submit" className={styles.submitBtn}>
          Book Appointment
        </button>
      </form>
    </div>
  );
}

export default Appointments;
