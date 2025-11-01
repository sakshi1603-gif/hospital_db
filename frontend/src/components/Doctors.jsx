import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Doctors.module.css";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    phone: "",
    experience: "",
  });
  const [editId, setEditId] = useState(null);

  // Fetch doctors
  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = () => {
    axios
      .get("http://localhost:5000/api/doctors")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.error(err));
  };

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add or Update doctor
  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, specialization, phone, experience } = formData;
    if (!name || !specialization)
      return alert("Please fill all required fields");

    if (editId) {
      // Update existing doctor
      axios
        .put(`http://localhost:5000/api/doctors/${editId}`, formData)
        .then(() => {
          fetchDoctors();
          setFormData({ name: "", specialization: "", phone: "", experience: "" });
          setEditId(null);
        })
        .catch((err) => console.error(err));
    } else {
      // Add new doctor
      axios
        .post("http://localhost:5000/api/doctors", formData)
        .then((res) => {
          setDoctors([...doctors, res.data]);
          setFormData({ name: "", specialization: "", phone: "", experience: "" });
        })
        .catch((err) => console.error(err));
    }
  };

  // Delete doctor
  const handleDeleteDoctor = (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      axios
        .delete(`http://localhost:5000/api/doctors/${id}`)
        .then(() => setDoctors(doctors.filter((d) => d.doctor_id !== id)))
        .catch((err) => console.error(err));
    }
  };

  // Edit doctor
  const handleEditDoctor = (doctor) => {
    setEditId(doctor.doctor_id);
    setFormData({
      name: doctor.name || "",
      specialization: doctor.specialization || "",
      phone: doctor.phone || "",
      experience: doctor.experience || "",
    });
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Doctor Management</h2>

      {/* Doctor List */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Specialization</th>
              <th>Phone</th>
              <th>Experience (yrs)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.length === 0 ? (
              <tr>
                <td colSpan="6" className={styles.noData}>
                  No doctors found
                </td>
              </tr>
            ) : (
              doctors.map((d) => (
                <tr key={d.doctor_id}>
                  <td>{d.doctor_id}</td>
                  <td>{d.name || "-"}</td>
                  <td>{d.specialization || "-"}</td>
                  <td>{d.phone || "—"}</td>
                  <td>{d.experience || "—"}</td>
                  <td>
                    <button
                      className={styles.editBtn}
                      onClick={() => handleEditDoctor(d)}
                    >
                      Edit
                    </button>
                    <button
                      className={styles.deleteBtn}
                      onClick={() => handleDeleteDoctor(d.doctor_id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Form */}
      <form className={styles.form} onSubmit={handleSubmit}>
        <h3>{editId ? "Edit Doctor" : "Add New Doctor"}</h3>

        <input
          type="text"
          name="name"
          placeholder="Doctor Name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="specialization"
          placeholder="Specialization"
          value={formData.specialization}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />
        <input
          type="number"
          name="experience"
          placeholder="Experience (in years)"
          value={formData.experience}
          onChange={handleChange}
        />

        <button type="submit" className={styles.submitBtn}>
          {editId ? "Update Doctor" : "Add Doctor"}
        </button>
      </form>
    </div>
  );
}

export default Doctors;
