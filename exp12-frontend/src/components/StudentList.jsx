import { useEffect, useState } from "react";
import axios from "axios";

const StudentList = ({ refreshFlag }) => {

  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  // ✅ Fetch students
  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:3090/students");
      setStudents(res.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  // ✅ Auto refresh when flag changes
  useEffect(() => {
    fetchStudents();
  }, [refreshFlag]);

  // ✅ Delete student
  const deleteStudent = async (id) => {
    try {
      await axios.delete(`http://localhost:3090/students/${id}`);
      fetchStudents();
    } catch (error) {
      console.error("Delete error:", error);
      alert("Delete failed ❌");
    }
  };

  // ✅ Update student
  const updateStudent = async () => {
    try {
      await axios.put(
        `http://localhost:3090/students/${editStudent.id}`,
        editStudent
      );

      alert("Updated successfully ✅");

      setEditStudent(null);
      fetchStudents();

    } catch (error) {
      console.error("Update error:", error);
      alert("Update failed ❌");
    }
  };

  return (
    <div>
      <h2>Student List</h2>

      {/* ✅ Table */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>Class</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.roll}</td>
              <td>{s.className}</td>
              <td>{s.email}</td>

              <td>
                <button
                  className="edit-btn"
                  onClick={() => setEditStudent({ ...s })}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteStudent(s.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Update Form */}
      {editStudent && (
        <div className="update-box">
          <h3>Update Student</h3>

          <input
            placeholder="Name"
            value={editStudent.name}
            onChange={(e) =>
              setEditStudent({ ...editStudent, name: e.target.value })
            }
          />

          <input
            placeholder="Roll"
            value={editStudent.roll}
            onChange={(e) =>
              setEditStudent({ ...editStudent, roll: e.target.value })
            }
          />

          <input
            placeholder="Class"
            value={editStudent.className}
            onChange={(e) =>
              setEditStudent({ ...editStudent, className: e.target.value })
            }
          />

          <input
            placeholder="Email"
            value={editStudent.email}
            onChange={(e) =>
              setEditStudent({ ...editStudent, email: e.target.value })
            }
          />

          <button className="update-btn" onClick={updateStudent}>
            Update
          </button>
        </div>
      )}
    </div>
  );
};

export default StudentList;