import React, { useState } from "react";

const AddStudent = ({ onAddStudents }) => {
  const [formData, setFormData] = useState({});
  const [student, setStudent] = useState("");
  const [marks, setMarks] = useState("");
  const [status, setStatus] = useState("pass");

  const resetForm = () => {
    setStudent("");
    setMarks("");
    setStatus("pass");
  };

  const HandleFormSubmit = (e) => {
    e.preventDefault();

    if (!student || !marks) return;
    const newStudent = {
      id: Date.now(),
      name: student,
      marks: marks,
      status: status,
    };

    onAddStudents(newStudent);
    resetForm();
  };

  const handleOptionChange = (e) => {
    setStatus(e.target.value);
  };

  return (
    <form onSubmit={HandleFormSubmit}>
      <label>Student Name</label>
      <input
        type="text"
        name="studentName"
        value={student}
        onChange={(e) => setStudent(e.target.value)}
      />
      <label>Marks</label>
      <input
        type="number"
        name="marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />
      <label>Status</label>
      <select name="status" value={status} onChange={handleOptionChange}>
        <option value="pass">Pass</option>
        <option value="fail">Fail</option>
      </select>
      <button type="submit">Add Student</button>
    </form>
  );
};

export default AddStudent;
