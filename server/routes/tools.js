import { Router } from 'express';
import { nanoid } from 'nanoid';

const router = Router();

const tools = [
  { id: 'json-formatter', name: 'JSON Formatter', icon: '{ }', route: '/tools/json-formatter' },
  { id: 'markdown-previewer', name: 'Markdown Previewer', icon: 'M↓', route: '/tools/markdown-previewer' },
  { id: 'color-picker', name: 'Color Picker', icon: '🎨', route: '/tools/color-picker' },
  { id: 'lorem-generator', name: 'Lorem Generator', icon: '¶', route: '/tools/lorem-generator' },
  { id: 'qr-code-generator', name: 'QR Code Generator', icon: '▣', route: '/tools/qr-code-generator' },
  { id: 'url-shortener', name: 'URL Shortener', icon: '🔗', route: '/tools/url-shortener' },
  { id: 'unit-converter', name: 'Unit Converter', icon: '⇄', route: '/tools/unit-converter' },
];

// In-memory URL store
const urlStore = new Map();

// GET /api/tools
router.get('/tools', (_req, res) => {
  res.json(tools);
});

// POST /api/shorten
router.post('/shorten', (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'url is required' });

  try {
    new URL(url); // validate
  } catch {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  const code = nanoid(7);
  urlStore.set(code, url);
  res.json({ code, shortUrl: `http://localhost:3001/api/s/${code}` });
});

// GET /api/s/:code — redirect
router.get('/s/:code', (req, res) => {
  const url = urlStore.get(req.params.code);
  if (!url) return res.status(404).json({ error: 'Not found' });
  res.redirect(301, url);
});

export default router;
