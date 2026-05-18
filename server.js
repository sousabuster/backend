const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI);
const SessionSchema = new mongoose.Schema({
  name: String,
  class: String,
  school: String,
  country: String,
  ip: String,
  userAgent: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Session = mongoose.model("Session", SessionSchema);

app.post("/save-player", async (req, res) => {

  try {

    await Session.create({
      ...req.body,
      ip: req.ip,
      userAgent: req.headers["user-agent"]
    });

    res.json({ success: true });

  } catch (err) {

    res.status(500).json({
      success: false
    });
  }

});

app.get("/stats", async (req, res) => {

  const total = await Session.countDocuments();

  res.json({
    total
  });

});

const PORT = process.env.PORT || 3000;

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Servidor ON"));