const express = require("express");
const { Pool } = require("pg");

const router = express.Router();
const db = new Pool();

// 사용자 ID로 사용자 정보를 조회하는 API
router.get("/user", async (req, res) => {
  const id = req.query.id;
  const q = "SELECT * FROM users "
          + "WHERE id = " + id;
  const result = await db.query(q);
  res.json(result.rows);
});

module.exports = router;
