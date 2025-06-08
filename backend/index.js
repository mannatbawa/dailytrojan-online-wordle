require("dotenv").config();
const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5001;

// PostgreSQL Connection Pool

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  ssl: {
    rejectUnauthorized: false,
  },
});

// Middleware
app.use(cors());
app.use(express.json());

// Test Endpoint
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Start the Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.get("/api/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS current_time");
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get("/api/questions", async (req, res) => {
  const { week } = req.query;
  try {
    const result = await pool.query("SELECT * FROM questions WHERE week = $1", [
      week,
    ]);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});
app.post("/api/responses", async (req, res) => {
  const { userId, questionId, selectedOption } = req.body;
  try {
    // Get the correct answer for the question
    const question = await pool.query(
      "SELECT correct_option FROM questions WHERE id = $1",
      [questionId]
    );
    const isCorrect = question.rows[0].correct_option === selectedOption;

    // Save the response
    await pool.query(
      "INSERT INTO responses (user_id, question_id, selected_option, is_correct) VALUES ($1, $2, $3, $4)",
      [userId, questionId, selectedOption, isCorrect]
    );

    res.json({ success: true, isCorrect });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});
