// src/components/Patients.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Patients.module.css";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    address: "",
    phone: "",
    disease: "",
    admit_date: "",
    discharge_date: "",
    doctor_id: "",
    room_id: ""
  });
  const [editingId, setEditingId] = useState(null);
  const API = "http://localhost:5000/api/patients";

  // Load patients
  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = () => {
    axios
      .get(API)
      .then((res) => setPatients(res.data))
      .catch((err) => console.error("Error fetching patients:", err));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  // Add or update
  const handleSubmit = (e) => {
    e.preventDefault();

    // basic validation
    if (!formData.name || !formData.disease || !formData.admit_date) {
      return alert("Please enter name, disease and admit date.");
    }

    if (editingId) {
      // Update
      axios
        .put(`${API}/${editingId}`, formData)
        .then(() => {
          fetchPatients();
          setEditingId(null);
          setFormData({
            name: "",
            age: "",
            gender: "",
            address: "",
            phone: "",
            disease: "",
            admit_date: "",
            discharge_date: "",
            doctor_id: "",
            room_id: ""
          });
        })
        .catch((err) => {
          console.error("Error updating patient:", err);
          alert("Failed to update patient.");
        });
    } else {
      // Create
      axios
        .post(API, formData)
        .then((res) => {
          // if backend returns created record, append; else refetch
          if (res.data && res.data.patient_id) {
            setPatients((prev) => [...prev, res.data]);
          } else {
            fetchPatients();
          }
          setFormData({
            name: "",
            age: "",
            gender: "",
            address: "",
            phone: "",
            disease: "",
            admit_date: "",
            discharge_date: "",
            doctor_id: "",
            room_id: ""
          });
        })
        .catch((err) => {
          console.error("Error adding patient:", err);
          alert("Failed to add patient.");
        });
    }
  };

  const handleEdit = (p) => {
    setEditingId(p.patient_id);
    setFormData({
      name: p.name || "",
      age: p.age || "",
      gender: p.gender || "",
      address: p.address || "",
      phone: p.phone || "",
      disease: p.disease || "",
      admit_date: p.admit_date ? p.admit_date.split("T")[0] : "",
      discharge_date: p.discharge_date ? p.discharge_date.split("T")[0] : "",
      doctor_id: p.doctor_id || "",
      room_id: p.room_id || ""
    });
    // scroll to form (optional)
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      name: "",
      age: "",
      gender: "",
      address: "",
      phone: "",
      disease: "",
      admit_date: "",
      discharge_date: "",
      doctor_id: "",
      room_id: ""
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;
    axios
      .delete(`${API}/${id}`)
      .then(() => {
        setPatients((prev) => prev.filter((p) => p.patient_id !== id));
      })
      .catch((err) => {
        console.error("Error deleting patient:", err);
        alert("Failed to delete patient.");
      });
  };

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Patient Management</h1>

    

      {/* Table */}
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Age</th><th>Gender</th><th>Address</th>
              <th>Phone</th><th>Disease</th><th>Admit Date</th><th>Discharge Date</th>
              <th>Doctor ID</th><th>Room ID</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.length === 0 ? (
              <tr><td colSpan="12" className={styles.noData}>No patients found</td></tr>
            ) : (
              patients.map((p) => (
                <tr key={p.patient_id}>
                  <td>{p.patient_id}</td>
                  <td>{p.name || "-"}</td>
                  <td>{p.age ?? "-"}</td>
                  <td>{p.gender || "-"}</td>
                  <td>{p.address || "-"}</td>
                  <td>{p.phone || "-"}</td>
                  <td>{p.disease || "-"}</td>
                  <td>{p.admit_date ? p.admit_date.split("T")[0] : "-"}</td>
                  <td>{p.discharge_date ? p.discharge_date.split("T")[0] : "-"}</td>
                  <td>{p.doctor_id ?? "-"}</td>
                  <td>{p.room_id ?? "-"}</td>
                  <td>
                    <button className={styles.editBtn} onClick={() => handleEdit(p)}>Edit</button>{" "}
                    <button className={styles.deleteBtn} onClick={() => handleDelete(p.patient_id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
          {/* Form (Add / Edit) */}
      <form className={styles.form} onSubmit={handleSubmit}>
        <h3>{editingId ? "Edit Patient" : "Add New Patient"}</h3>

        <div className={styles.formGrid}>
          <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
          <input name="age" type="number" placeholder="Age" value={formData.age} onChange={handleChange} />
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
          <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
          <input name="disease" placeholder="Disease" value={formData.disease} onChange={handleChange} required />
          <input name="admit_date" type="date" value={formData.admit_date} onChange={handleChange} />
          <input name="discharge_date" type="date" value={formData.discharge_date} onChange={handleChange} />
          <input name="doctor_id" type="number" placeholder="Doctor ID" value={formData.doctor_id} onChange={handleChange} />
          <input name="room_id" type="number" placeholder="Room ID" value={formData.room_id} onChange={handleChange} />
        </div>

        <div style={{ marginTop: 10 }}>
          <button type="submit" className={styles.addBtn}>
            {editingId ? "Update Patient" : "Add Patient"}
          </button>
          {editingId && (
            <button type="button" className={styles.cancelBtn} onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
      </div>
    </div>
  );
}
