import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import Database from "better-sqlite3";

const db = new Database("morning_report.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    language TEXT DEFAULT 'zh',
    push_time TEXT DEFAULT '07:30',
    push_enabled INTEGER DEFAULT 1
  );
  
  CREATE TABLE IF NOT EXISTS history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT UNIQUE,
    content TEXT,
    language TEXT
  );

  INSERT OR IGNORE INTO settings (id, language, push_time, push_enabled) VALUES (1, 'zh', '07:30', 1);
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/settings", (req, res) => {
    const settings = db.prepare("SELECT * FROM settings WHERE id = 1").get();
    res.json(settings);
  });

  app.post("/api/settings", (req, res) => {
    const { language, push_time, push_enabled } = req.body;
    db.prepare("UPDATE settings SET language = ?, push_time = ?, push_enabled = ? WHERE id = 1")
      .run(language, push_time, push_enabled ? 1 : 0);
    res.json({ success: true });
  });

  app.get("/api/history", (req, res) => {
    const history = db.prepare("SELECT * FROM history ORDER BY date DESC LIMIT 20").all();
    res.json(history);
  });

  app.post("/api/history", (req, res) => {
    const { date, content, language } = req.body;
    try {
      db.prepare("INSERT INTO history (date, content, language) VALUES (?, ?, ?)")
        .run(date, JSON.stringify(content), language);
      res.json({ success: true });
    } catch (e) {
      // If already exists, update it
      db.prepare("UPDATE history SET content = ?, language = ? WHERE date = ?")
        .run(JSON.stringify(content), language, date);
      res.json({ success: true, updated: true });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
