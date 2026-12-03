const express = require("express");
const { Pool } = require("pg");

const app = express();
const db = new Pool();

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.listen(3000);
