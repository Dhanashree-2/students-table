import React, { useState, useEffect } from "react";
import StudentTable from "./components/StudentTable";
import StudentForm from "./components/StudentForm";
import data from "./data/students.json";
import * as XLSX from "xlsx";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simulated Loading
  useEffect(() => {

    setTimeout(() => {
      setStudents(data);
      setLoading(false);
    }, 1000);

  }, []);

  // Add Student
  const addStudent = (student) => {

  const newStudent = {
    ...student,
    id: students.length + 1
  };

  setStudents([...students, newStudent]);
};

  // Update Student
  const updateStudent = (updatedStudent) => {

    const updatedList = students.map((student) =>
      student.id === updatedStudent.id ? updatedStudent : student
    );

    setStudents(updatedList);
    setEditingStudent(null);
  };

  // Delete Student
  const deleteStudent = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudents(students.filter((student) => student.id !== id));
    }
  };

  // Excel Download
  const downloadExcel = () => {

  const formattedStudents = students.map((student) => ({
    ID: student.id,
    Name: student.name,
    Email: student.email,
    Age: student.age
  }));

  const worksheet = XLSX.utils.json_to_sheet(formattedStudents);

  // Set column widths
  worksheet["!cols"] = [
    { wch: 6 },   // ID
    { wch: 20 },  // Name
    { wch: 35 },  // Email
    { wch: 8 }    // Age
  ];

  // Make header bold
  const header = ["A1","B1","C1","D1"];

  header.forEach(cell => {
    if (worksheet[cell]) {
      worksheet[cell].s = {
        font: { bold: true }
      };
    }
  });

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

  XLSX.writeFile(workbook, "Students_Report.xlsx");

};
  
  if (loading) {
    return <h2>Loading students...</h2>;
  }

  return (
  <div className="container">

    <h1>Students Table</h1>

    <StudentForm
      addStudent={addStudent}
      updateStudent={updateStudent}
      editingStudent={editingStudent}
    />

    <button className="download-btn" onClick={downloadExcel}>
      Download Excel
    </button>

    <StudentTable
      students={students}
      onEdit={setEditingStudent}
      onDelete={deleteStudent}
    />

  </div>
);
}

export default App;