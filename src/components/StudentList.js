import React from "react";

const StudentList = ({ students, onDelete, searchQuery }) => {
  //   const students = [
  //     { name: "Alice", marks: 85, status: "pass" },
  //     { name: "Bob", marks: 45, status: "fail" },
  //     { name: "Charlie", marks: 72, status: "pass" },
  //   ];

  //   const handleDelete = (id) => {
  //     console.log(id);
  //     const filteredStudents = students.filter((student) => student.id !== id);

  //   };
  if (students.length === 0 && searchQuery) {
    return <p>No students found.</p>;
  }
  return (
    <ul>
      {students?.map((student) => (
        <li key={student.id}>
          <h4>Name: {student.name}</h4>
          <span>{student.marks}</span>
          <h5>{student.status}</h5>
          <button onClick={() => onDelete(student.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

export default StudentList;
