const Developer = require("../models/developerModel");

exports.createDeveloper = async (req, res) => {
  try {
    const dev = await Developer.create(req.body);
    res.status(201).json(dev);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getDevelopers = async (req, res) => {
  try {
    const { specialization, available } = req.query;
    const filter = {};
    if (specialization) filter.specializations = specialization;
    if (available !== undefined) filter.available = available === "true";
    const devs = await Developer.find(filter).sort({ createdAt: -1 });
    res.json(devs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDeveloperById = async (req, res) => {
  try {
    const dev = await Developer.findById(req.params.id);
    if (!dev) return res.status(404).json({ message: "Developer not found" });
    res.json(dev);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateDeveloper = async (req, res) => {
  try {
    const dev = await Developer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!dev) return res.status(404).json({ message: "Developer not found" });
    res.json(dev);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteDeveloper = async (req, res) => {
  try {
    const dev = await Developer.findByIdAndDelete(req.params.id);
    if (!dev) return res.status(404).json({ message: "Developer not found" });
    res.json({ message: "Developer deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
