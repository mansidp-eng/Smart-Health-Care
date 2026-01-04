
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const prescriptionRoutes = require("./routes/prescription");
const reminderRoutes = require("./routes/reminder");
const nutritionRoutes = require("./routes/nutrition");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/smarthealth");

app.use("/prescription", prescriptionRoutes);
app.use("/reminder", reminderRoutes);
app.use("/nutrition", nutritionRoutes);

app.get("/", (_, res) => res.send("Backend running"));

app.listen(5000, () => console.log("Backend running on port 5000"));
