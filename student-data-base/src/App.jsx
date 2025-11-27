import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import AddRecord from "./components/AddRecord";
import AttendanceList from "./components/AttendanceList";
import AttendanceSummary from "./components/AttendanceSummary";
import SummaryChart from "./components/SummaryChart";

function App() {
  const [records, setRecords] = useState([]);
  const [page, setPage] = useState("home"); // <-- NEW: controls navigation

  const addRecord = (student, status) => {
    const newRec = {
      id: Date.now(),
      student,
      status,
      date: new Date().toLocaleDateString(),
      month: new Date().toLocaleString("default", { month: "long" }),
    };
    setRecords([newRec, ...records]);
  };

  return (
    <>
      <Navbar setPage={setPage} />   {/* pass page changer */}

      <div className="container">
        
        {page === "home" && (
          <div className="section">
            <h2>Welcome to Attendance System</h2>
            <p>Select an option from the navigation bar.</p>
          </div>
        )}

        {page === "add" && (
          <div className="section">
            <AddRecord addRecord={addRecord} />
          </div>
        )}

        {page === "summary" && (
          <div className="section">
            <AttendanceSummary records={records} />
          </div>
        )}

        {page === "chart" && (
          <div className="section">
            <SummaryChart records={records} />
          </div>
        )}

        {page === "records" && (
          <div className="section">
            <AttendanceList records={records} />
          </div>
        )}

      </div>
    </>
  );
}

export default App;
