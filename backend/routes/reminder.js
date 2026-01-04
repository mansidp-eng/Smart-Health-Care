
const express = require("express");
const Medicine = require("../models/Medicine");
const router = express.Router();

router.post("/add", async (req, res) => {
  await Medicine.create(req.body);
  res.json({ message: "Saved" });
});

router.get("/all", async (_, res) => {
  res.json(await Medicine.find());
});

module.exports = router;
