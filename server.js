const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'submissions.json');

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]', 'utf8');

function readSubmissions() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    console.error('读取 submissions.json 失败：', err);
    return [];
  }
}

function writeSubmissions(list) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf8');
}

// 可选接口：保留给网页后续扩展/教师端数据保存使用。
app.get('/api/submissions', (req, res) => {
  res.json(readSubmissions());
});

app.post('/api/submissions', (req, res) => {
  const list = readSubmissions();
  const record = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    createdAt: new Date().toISOString(),
    ...req.body
  };
  list.push(record);
  writeSubmissions(list);
  res.json({ ok: true, record });
});

app.delete('/api/submissions', (req, res) => {
  writeSubmissions([]);
  res.json({ ok: true });
});

app.use(express.static(path.join(__dirname, 'public')));

// 让 Render / 刷新页面都回到首页。
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`燕子窠生态茶园网页已启动：http://localhost:${PORT}`);
});
