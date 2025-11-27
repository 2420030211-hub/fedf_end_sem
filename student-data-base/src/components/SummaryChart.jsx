export default function SummaryChart({ records }) {
  const present = records.filter((r) => r.status === "Present").length;
  const absent = records.filter((r) => r.status === "Absent").length;

  const total = present + absent || 1;

  const presentBar = (present / total) * 100;
  const absentBar = (absent / total) * 100;

  return (
    <div>
      <h2>Overview Chart</h2>

      <div style={{ width: "100%", background: "#ddd", height: 25, borderRadius: 8 }}>
        <div
          style={{
            width: `${presentBar}%`,
            height: 25,
            background: "green",
            borderRadius: 8,
            float: "left",
          }}
        ></div>
        <div
          style={{
            width: `${absentBar}%`,
            height: 25,
            background: "red",
            borderRadius: 8,
            float: "left",
          }}
        ></div>
      </div>

      <p>Present: {present}</p>
      <p>Absent: {absent}</p>
    </div>
  );
}
