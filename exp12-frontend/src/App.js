import { useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";
import "./App.css"; // ✅ import CSS

function App() {

  const [refreshFlag, setRefreshFlag] = useState(false);

  const refresh = () => {
    setRefreshFlag(prev => !prev); // ✅ safer toggle
  };

  return (
    <div className="container">

      <h1 className="title">🎓 Student Management System</h1>

      {/* Add Student */}
      <AddStudent refresh={refresh} />

      {/* Student List */}
      <StudentList refreshFlag={refreshFlag} refresh={refresh} />

    </div>
  );
}

export default App;