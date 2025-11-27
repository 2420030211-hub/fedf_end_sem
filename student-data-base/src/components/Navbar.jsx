export default function Navbar({ setPage }) {
  return (
    <div
      style={{
        background: "#0066ff",
        padding: "15px 0",
        color: "white",
        textAlign: "center",
        fontSize: "22px",
      }}
    >
      <div style={{ fontSize: "26px", marginBottom: "10px", fontWeight: "bold" }}>
        Attendance Management System
      </div>

      <div style={{ marginTop: "10px" }}>
        <span className="navItem" onClick={() => setPage("home")}>Home</span>
        <span className="navItem" onClick={() => setPage("add")}>Add Record</span>
        <span className="navItem" onClick={() => setPage("summary")}>Summary</span>
        <span className="navItem" onClick={() => setPage("chart")}>Chart</span>
        <span className="navItem" onClick={() => setPage("records")}>Records</span>
      </div>
    </div>
  );
}
