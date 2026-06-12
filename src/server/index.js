const express = require('express');
const next = require('next');
const uploadRoutes = require('./routes/upload');
const processRoutes = require('./routes/process');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

const PORT = process.env.PORT || 8080;

app.prepare().then(() => {
  const server = express();
  server.use(express.json());

  server.use('/api/upload', uploadRoutes);
  server.use('/api/process', processRoutes);

  server.all('*', (req, res) => handle(req, res));

  server.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://localhost:${PORT}`);
  });
});