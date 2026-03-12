import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

import './App.css';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", age: 20 },
  ]);
  const [formData, setFormData] = useState({ name: "", email: "", age: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [loading, setLoading] = useState(false);

  // 1. Simulated Loading State
  useEffect(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 800);
  }, []);

  // 2. Form Validation & Submission (Create/Update)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.age) {
      alert("All fields are mandatory!");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      alert("Invalid email format!");
      return;
    }

    if (isEditing) {
      setStudents(
        students.map((s) =>
          s.id === currentId ? { ...formData, id: currentId } : s,
        ),
      );
      setIsEditing(false);
    } else {
      setStudents([...students, { ...formData, id: Date.now() }]);
    }
    setFormData({ name: "", email: "", age: "" });
  };

  // 3. Delete with Confirmation
  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  // 4. Excel Download Logic
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const data = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(data, "Students_List.xlsx");
  };

  if (loading)
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Simulating Loading...</h2>
      </div>
    );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Student Table Assignment</h2>

      {/* Form Section */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          type="number"
          placeholder="Age"
          value={formData.age}
          onChange={(e) => setFormData({ ...formData, age: e.target.value })}
        />
        <button type="submit">
          {isEditing ? "Update Student" : "Add Student"}
        </button>
      </form>

      <button
        onClick={downloadExcel}
        style={{
          marginBottom: "10px",
          backgroundColor: "green",
          color: "white",
        }}
      >
        Download Excel
      </button>

      {/* Table Section */}
      <table
        border="1"
        cellPadding="10"
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>
              <td>
                <button
                  onClick={() => {
                    setIsEditing(true);
                    setCurrentId(student.id);
                    setFormData(student);
                  }}
                >
                  Edit
                </button>
                <button onClick={() => deleteStudent(student.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
