import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Root path on Render or fallback to local directory
const projectRoot = process.env.RENDER_PROJECT_ROOT || '/opt/render/project/src';
const distPath = path.join(projectRoot, 'dist');

app.use(express.json());
app.use(express.static(distPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Serving static files from ${distPath}`);
});
