// server.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

// Setup correct file paths (needed for ES Modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static files from the "src" folder
app.use(express.static(path.join(__dirname, "src")));

// Default route — serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "src", "index.html"));
});

// Example API (optional)
app.get("/api", (req, res) => {
  res.json({ message: "Doctor Search Backend is Running 🚀" });
});

// Start server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
