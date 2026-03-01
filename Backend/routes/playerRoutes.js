const express = require("express");
const {
  createPlayer,
  getPlayers,
  getPlayerById,
  updatePlayer,
  deletePlayer,
} = require("../controllers/playerController");

const router = express.Router();

router.post("/", createPlayer);
router.get("/", getPlayers);
router.get("/:id", getPlayerById);
router.patch("/:id", updatePlayer);
router.delete("/:id", deletePlayer);

module.exports = router;
