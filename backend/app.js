const express = require('express');
const app = express();

// IMPORTANT for Render
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

let courses = [
  { id: 1, name: "Web Technology" },
  { id: 2, name: "Cloud Computing" },
  { id: 3, name: "DevOps" }
];

app.get('/api/courses', (req, res) => {
  res.json(courses);
});

app.post('/api/register', (req, res) => {
  const { student, course } = req.body;
  res.json({ message: `${student} registered for ${course}` });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
