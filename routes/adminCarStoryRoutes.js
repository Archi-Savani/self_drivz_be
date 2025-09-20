const express = require("express");
const { auth, requireAdmin } = require("../middlewares/auth");
const { uploadAdminCarStoryAssets } = require("../middlewares/upload");
const {
	createStory,
	getStories,
	getStoryById,
	updateStory,
	deleteStory,
	updateStoryStatus,
} = require("../controllers/AdminCarStory");

const router = express.Router();

// Admin only
router.post("/", auth, requireAdmin, uploadAdminCarStoryAssets, createStory);
router.get("/", auth, requireAdmin, getStories);
router.get("/:id", auth, requireAdmin, getStoryById);
router.put("/:id", auth, requireAdmin, uploadAdminCarStoryAssets, updateStory);
router.delete("/:id", auth, requireAdmin, deleteStory);

module.exports = router;


