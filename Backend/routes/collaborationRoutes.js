const express = require("express");
const {
  createCollaboration,
  getCollaborations,
  respondToRequest,
  updateStatus,
} = require("../controllers/collaborationController");

const router = express.Router();

router.post("/", createCollaboration);
router.get("/", getCollaborations);
router.patch("/:id/respond", respondToRequest);
router.patch("/:id/status", updateStatus);

module.exports = router;
