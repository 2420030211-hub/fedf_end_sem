import { useState } from "react";

export default function AddRecord({ addRecord }) {
  const [student, setStudent] = useState("");
  const [status, setStatus] = useState("Present");

  const handleAdd = () => {
    if (!student) return alert("Enter student name");
    addRecord(student, status);
    setStudent("");
  };

  return (
    <div>
      <h2>Add Attendance Record</h2>

      <input
        style={{ padding: 10, width: "100%", marginBottom: 10 }}
        placeholder="Student Name"
        value={student}
        onChange={(e) => setStudent(e.target.value)}
      />

      <select
        style={{ padding: 10, width: "100%", marginBottom: 10 }}
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Present</option>
        <option>Absent</option>
      </select>

      <button
        onClick={handleAdd}
        style={{
          width: "100%",
          padding: 12,
          background: "#0066ff",
          color: "white",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
        }}
      >
        Add Record
      </button>
    </div>
  );
}
