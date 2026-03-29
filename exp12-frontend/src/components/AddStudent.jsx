import { useState } from "react";
import axios from "axios";

const AddStudent = ({ refresh }) => {

  const [student, setStudent] = useState({
    name: "",
    roll: "",
    className: "",
    email: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:3090/students", student);

    setStudent({ name: "", roll: "", className: "", email: "" });

    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={student.name} onChange={handleChange} placeholder="Name" />
      <input name="roll" value={student.roll} onChange={handleChange} placeholder="Roll" />
      <input name="className" value={student.className} onChange={handleChange} placeholder="Class" />
      <input name="email" value={student.email} onChange={handleChange} placeholder="Email" />

      <button type="submit">Add Student</button>
    </form>
  );
};

export default AddStudent;