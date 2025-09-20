// routes/adminBannerRoutes.js
const express = require("express");
const multer = require("multer");
const router = express.Router();

const {
    createBanner,
    getAllBanners,
    getBannerById,
    updateBanner,
    deleteBanner,
} = require("../controllers/AdminBanner");

const { uploadSingleImage } = require("../utils/uploadSingleFile");
const { auth, requireAdmin } = require("../middlewares/auth");

const upload = multer({ storage: multer.memoryStorage() });

// ✅ Routes
router.post("/", auth, requireAdmin, upload.single("bannerImage"), uploadSingleImage, createBanner);
router.get("/", auth, requireAdmin, getAllBanners);
router.get("/:id", auth, requireAdmin, getBannerById);
router.put("/:id", auth, requireAdmin, upload.single("bannerImage"), uploadSingleImage, updateBanner);
router.delete("/:id", auth, requireAdmin, deleteBanner);

module.exports = router;
