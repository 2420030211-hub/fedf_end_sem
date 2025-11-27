import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let records = [];

app.get("/records", (req, res) => {
  res.status(200).json(records);
});

app.post("/records", (req, res) => {
  const { student, status } = req.body;

  if (!student || !status) {
    return res.status(400).json({ error: "Student and status are required" });
  }

  const newRecord = {
    id: Date.now().toString(),
    student,
    status,
    date: new Date().toLocaleDateString(),
    month: new Date().toLocaleString("default", { month: "long" }),
  };

  records.push(newRecord);
  res.status(201).json(newRecord);
});

app.put("/records/:id", (req, res) => {
  const { id } = req.params;
  const { student, status } = req.body;

  const record = records.find((rec) => rec.id === id);

  if (!record) {
    return res.status(404).json({ error: "Record not found" });
  }

  if (student) record.student = student;
  if (status) record.status = status;

  res.status(200).json(record);
});
app.patch("/records/:id", (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const record = records.find((rec) => rec.id === id);

  if (!record) {
    return res.status(404).json({ error: "Record not found" });
  }

  for (let key in updates) {
    record[key] = updates[key];
  }

  res.status(200).json(record);
});


app.delete("/records/:id", (req, res) => {
  const { id } = req.params;

  const before = records.length;
  records = records.filter((rec) => rec.id !== id);

  if (records.length === before) {
    return res.status(404).json({ error: "Record not found" });
  }

  res.status(204).send();
});

const PORT = 5000;
app.listen(PORT, () =>
  console.log(`Backend running on http://localhost:${PORT}`)
);
