const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.json');
const ADMIN_PASS = 'admin123';

app.use(cors());
app.use(express.json());
app.use(express.static('../')); // Serve frontend

// Load data
async function loadData() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    return { messages: [], projects: [], comments: [], stats: { visits: 0, projectsViews: {} }, admin: { password: ADMIN_PASS } };
  }
}

// Save data
async function saveData(data) {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

// Stats increment
app.use((req, res, next) => {
  loadData().then(data => {
    data.stats.visits++;
    saveData(data);
  });
  next();
});

// Contact form
app.post('/api/messages', async (req, res) => {
  const data = await loadData();
  data.messages.push({
    id: Date.now(),
    ...req.body,
    timestamp: new Date().toISOString()
  });
  await saveData(data);
  res.json({ success: true });
});

// Projects
app.get('/api/projects', async (req, res) => {
  const data = await loadData();
  res.json(data.projects);
});

app.post('/api/projects', async (req, res) => {
  if (req.headers.authorization !== `Bearer ${ADMIN_PASS}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const data = await loadData();
  const newProject = { id: Date.now(), ...req.body };
  data.projects.push(newProject);
  await saveData(data);
  res.json(newProject);
});

// Comments
app.get('/api/comments', async (req, res) => {
  const data = await loadData();
  res.json(data.comments);
});

app.post('/api/comments', async (req, res) => {
  const data = await loadData();
  data.comments.push({
    id: Date.now(),
    ...req.body,
    timestamp: new Date().toISOString()
  });
  await saveData(data);
  res.json({ success: true });
});

// Stats
app.get('/api/stats', async (req, res) => {
  const data = await loadData();
  res.json(data.stats);
});

// Admin login (simple)
app.post('/api/admin/login', (req, res) => {
  if (req.body.password === ADMIN_PASS) {
    res.json({ token: ADMIN_PASS });
  } else {
    res.status(401).json({ error: 'Wrong password' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
  console.log('Admin: /admin.html (pass: admin123)');
});

