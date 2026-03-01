const mongoose = require("mongoose");

const milestoneSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    dueDate: { type: Date },
    done: { type: Boolean, default: false },
  },
  { _id: false }
);

const collaborationSchema = new mongoose.Schema(
  {
    playerId: { type: mongoose.Schema.Types.ObjectId, ref: "Player", required: true },
    developerId: { type: mongoose.Schema.Types.ObjectId, ref: "Developer", required: true },
    gameId: { type: mongoose.Schema.Types.ObjectId, ref: "Game", required: true },
    requestDescription: { type: String, required: true, trim: true },
    estimatedHours: { type: Number, required: true, min: 1 },
    cost: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["pending", "accepted", "in-progress", "completed", "cancelled", "rejected"],
      default: "pending",
    },
    timeline: {
      startDate: { type: Date },
      endDate: { type: Date },
    },
    milestones: { type: [milestoneSchema], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Collaboration", collaborationSchema);
