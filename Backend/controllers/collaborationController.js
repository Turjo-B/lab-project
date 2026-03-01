const Collaboration = require("../models/collaborationModel");
const Player = require("../models/playerModel");
const Developer = require("../models/developerModel");
const Game = require("../models/gameModel");

exports.createCollaboration = async (req, res) => {
  try {
    const { playerId, developerId, gameId, requestDescription, estimatedHours, milestones } = req.body;
    const player = await Player.findById(playerId);
    if (!player || !player.active) {
      return res.status(404).json({ message: "Player not found or inactive" });
    }
    if (!["premium", "elite"].includes(player.membershipLevel)) {
      return res.status(403).json({ message: "Premium or elite membership required" });
    }
    const developer = await Developer.findById(developerId);
    if (!developer || !developer.available) {
      return res.status(404).json({ message: "Developer not available" });
    }
    const game = await Game.findById(gameId);
    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }
    const cost = developer.hourlyRate * estimatedHours;
    const collaboration = await Collaboration.create({
      playerId,
      developerId,
      gameId,
      requestDescription,
      estimatedHours,
      cost,
      milestones
    });
    res.status(201).json(collaboration);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getCollaborations = async (req, res) => {
  try {
    const collaborations = await Collaboration.find()
      .populate("playerId", "name email membershipLevel")
      .populate("developerId", "name email hourlyRate")
      .populate("gameId", "title genre");
    res.json(collaborations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.respondToRequest = async (req, res) => {
  try {
    const { action } = req.body;
    const collaboration = await Collaboration.findById(req.params.id);
    if (!collaboration) {
      return res.status(404).json({ message: "Request not found" });
    }
    if (collaboration.status !== "pending") {
      return res.status(400).json({ message: "Request already processed" });
    }
    if (action === "accept") collaboration.status = "accepted";
    else if (action === "reject") collaboration.status = "rejected";
    else return res.status(400).json({ message: "Invalid action" });
    await collaboration.save();
    res.json(collaboration);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["in-progress", "completed", "cancelled"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const collaboration = await Collaboration.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!collaboration) {
      return res.status(404).json({ message: "Request not found" });
    }
    res.json(collaboration);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
