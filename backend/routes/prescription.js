
const express = require("express");
const multer = require("multer");
const Tesseract = require("tesseract.js");
const router = express.Router();

const upload = multer({
  storage: multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => cb(null, Date.now()+"-"+file.originalname)
  })
});

router.get("/scan", (_, res) => res.send("Use POST to upload image"));

router.post("/scan", upload.single("image"), async (req, res) => {
  try {
    const result = await Tesseract.recognize(req.file.path, "eng");
    res.json({ text: result.data.text });
  } catch {
    res.status(500).json({ error: "OCR failed" });
  }
});

module.exports = router;
