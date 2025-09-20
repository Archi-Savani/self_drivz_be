// controllers/adminBannerController.js
const AdminBanner = require("../models/AdminBanner");

// ✅ Create Banner
const createBanner = async (req, res) => {
    try {
        if (!req.imageUrl) {
            return res.status(400).json({ success: false, message: "Banner image is required" });
        }

        const newBanner = new AdminBanner({
            bannerImage: req.imageUrl,
            title: req.body.title,
            subtitle: req.body.subtitle,
        });

        await newBanner.save();
        res.status(201).json({
            success: true,
            message: "Banner created successfully",
            data: newBanner,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create banner",
            error: error.message,
        });
    }
};

// ✅ Get All Banners
const getAllBanners = async (req, res) => {
    try {
        const banners = await AdminBanner.find();
        res.status(200).json({ success: true, data: banners });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch banners",
            error: error.message,
        });
    }
};

// ✅ Get Banner by ID
const getBannerById = async (req, res) => {
    try {
        const banner = await AdminBanner.findById(req.params.id);
        if (!banner) {
            return res.status(404).json({ success: false, message: "Banner not found" });
        }
        res.status(200).json({ success: true, data: banner });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch banner",
            error: error.message,
        });
    }
};

// ✅ Update Banner
const updateBanner = async (req, res) => {
    try {
        const updateData = {
            title: req.body.title,
            subtitle: req.body.subtitle,
        };

        // If a new image is uploaded
        if (req.imageUrl) {
            updateData.bannerImage = req.imageUrl;
        }

        const updatedBanner = await AdminBanner.findByIdAndUpdate(req.params.id, updateData, {
            new: true,
        });

        if (!updatedBanner) {
            return res.status(404).json({ success: false, message: "Banner not found" });
        }

        res.status(200).json({
            success: true,
            message: "Banner updated successfully",
            data: updatedBanner,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update banner",
            error: error.message,
        });
    }
};

// ✅ Delete Banner
const deleteBanner = async (req, res) => {
    try {
        const deletedBanner = await AdminBanner.findByIdAndDelete(req.params.id);
        if (!deletedBanner) {
            return res.status(404).json({ success: false, message: "Banner not found" });
        }

        res.status(200).json({ success: true, message: "Banner deleted successfully" });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete banner",
            error: error.message,
        });
    }
};

module.exports = {
    createBanner,
    getAllBanners,
    getBannerById,
    updateBanner,
    deleteBanner,
};
