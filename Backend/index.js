const express = require('express');
const cors = require('cors');
const app = express();

require('dotenv').config();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const router = require("./routes/gameRoutes");
const playerRoutes = require("./routes/playerRoutes");
const developerRoutes = require("./routes/developerRoutes");
const collaborationRoutes = require("./routes/collaborationRoutes");

app.use("/api/games", router);
app.use("/api/players", playerRoutes);
app.use("/api/developers", developerRoutes);
app.use("/api/collaborations", collaborationRoutes);

const mongoose = require('mongoose');
console.log("USING MongoDB_URI =", process.env.MongoDB_URI ? "***" : "not set");

mongoose.connect(process.env.MongoDB_URI).then(() => {
  console.log('Connected to MongoDB');
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}).catch((error) => {
  console.error('Error connecting to MongoDB:', error);
});
