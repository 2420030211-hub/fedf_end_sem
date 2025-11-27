export default function AttendanceList({ records }) {
  return (
    <div>
      <h2>Attendance Records</h2>

      {records.length === 0 ? (
        <p>No records yet</p>
      ) : (
        records.map((r) => (
          <div
            key={r.id}
            style={{
              padding: 12,
              marginBottom: 10,
              borderRadius: 8,
              background: "#f4f4f4",
            }}
          >
            <strong>{r.student}</strong> - {r.status} <br />
            <small>{r.date} • {r.month}</small>
          </div>
        ))
      )}
    </div>
  );
}
