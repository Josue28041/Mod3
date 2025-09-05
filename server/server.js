const express = require('express');
const cors = require('cors');
const data = require('./data');

const app = express();
app.use(cors());

// GET /api/items?q=texto   ← filtrado por querystring
app.get('/api/items', (req, res) => {
  const q = (req.query.q || '').toLowerCase().trim();
  const items = q
    ? data.filter(it =>
        it.title.toLowerCase().includes(q) ||
        it.author.toLowerCase().includes(q) ||
        (it.tags || []).some(t => t.toLowerCase().includes(q))
      )
    : data;
  res.json({ count: items.length, items });
});

// detalle por id
app.get('/api/items/:id', (req, res) => {
  const item = data.find(i => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));