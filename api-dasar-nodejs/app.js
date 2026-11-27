const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

const tasks = [
  { id: 1, title: "Belajar Node.js", completed: false },
  { id: 2, title: "Membuat server Express.js", completed: true },
  { id: 3, title: "Menguji API dengan Postman", completed: false },
];

app.get("/api/tasks", (req, res) => {
  res.status(200).json({
    success: true,
    data: tasks,
  });
});

app.get("/api/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);

  const task = tasks.find((item) => item.id === taskId);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: `Tugas dengan ID ${taskId} tidak ditemukan.`,
    });
  }

  res.status(200).json({
    success: true,
    data: task,
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
