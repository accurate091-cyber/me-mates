import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const distDir = path.join(__dirname, 'dist');
app.use(express.static(distDir));

app.post('/api/speak', async (req, res) => {
  const { text } = req.body ?? {};
  if (!text) {
    return res.status(400).json({ error: 'Missing text' });
  }
  // ต่อยอดเรียก Azure Speech REST API / SDK ที่นี่ในขั้นถัดไป
  res.json({ status: 'ok', receivedLength: text.length });
});

app.use((req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
