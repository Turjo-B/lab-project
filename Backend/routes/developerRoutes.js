const express = require("express");
const {
  createDeveloper,
  getDevelopers,
  getDeveloperById,
  updateDeveloper,
  deleteDeveloper,
} = require("../controllers/developerController");

const router = express.Router();

router.post("/", createDeveloper);
router.get("/", getDevelopers);
router.get("/:id", getDeveloperById);
router.patch("/:id", updateDeveloper);
router.delete("/:id", deleteDeveloper);

module.exports = router;
