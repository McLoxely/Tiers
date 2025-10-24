const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// --- Get all GMs ---
app.get("/gms", async (req, res) => {
  try {
    const allGms = await pool.query("SELECT * FROM gms ORDER BY name");
    res.json(allGms.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// --- Get stats for one GM ---
app.get("/gms/:id/stats", async (req, res) => {
  const { id } = req.params;
  try {
    const stats = await pool.query("SELECT * FROM gm_stats WHERE gm_id = $1", [id]);
    res.json(stats.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// --- Placeholder for writeups ---
app.get("/gms/:id/writeups", async (req, res) => {
  const { id } = req.params;
  try {
    const writeups = await pool.query("SELECT * FROM gm_writeups WHERE gm_id = $1", [id]);
    res.json(writeups.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

app.listen(5050, () => {
  console.log("Server running on port 5050");
});
