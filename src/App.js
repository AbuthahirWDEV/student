import logo from "./logo.svg";
import "./App.css";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";
import SearchBar from "./components/SearchBar";
import { useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const handleAddStudents = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  const handledelete = (id) => {
    const filteredStudents = students.filter((student) => student.id !== id);
    setStudents(filteredStudents);
  };

  const handleStudentSearch = (query) => {
    setSearchQuery(query); // store only the text
  };
  // derive filtered list here (always correct)
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="App">
      <AddStudent onAddStudents={handleAddStudents} />
      <StudentList students={filteredStudents} onDelete={handledelete} searchQuery={searchQuery}/>
      <SearchBar onSearch={handleStudentSearch} />
    </div>
  );
}

export default App;
