export default function AttendanceSummary({ records }) {
  if (records.length === 0)
    return <p>No attendance data available yet.</p>;

  const total = records.length;
  const present = records.filter((r) => r.status === "Present").length;
  const percent = ((present / total) * 100).toFixed(1);

  const months = {};
  records.forEach((r) => {
    if (!months[r.month]) months[r.month] = 0;
    if (r.status === "Present") months[r.month]++;
  });

  return (
    <div>
      <h2>Summary</h2>
      <p><strong>Total Records:</strong> {total}</p>
      <p><strong>Present:</strong> {present}</p>
      <p><strong>Attendance %:</strong> {percent}%</p>

      <h3>Monthly Overview</h3>
      {Object.keys(months).map((m) => (
        <p key={m}>
          {m}: {months[m]} Present Days
        </p>
      ))}
    </div>
  );
}
