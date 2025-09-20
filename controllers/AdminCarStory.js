const AdminCarStory = require("../models/AdminCarStory");
const { uploadFile } = require("../utils/uploadSingleFile");

// Create
const createStory = async (req, res) => {
    try {
        const payload = { ...req.body };
        // Single images: carImage, hstImage
        if (req.files) {
            if (req.files.carImage && req.files.carImage[0]) {
                payload.carImage = await uploadFile(req.files.carImage[0].buffer);
            }
            if (req.files.hstImage && req.files.hstImage[0]) {
                payload.hstImage = await uploadFile(req.files.hstImage[0].buffer);
            }
        }

        const story = await AdminCarStory.create(payload);
        res.status(201).json({ success: true, data: story });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// List with filters: carModel, hostName, location; ranges: rating, pricePerDay
const getStories = async (req, res) => {
	try {
        const { carModel, hostName, location, minRating, maxRating, minPrice, maxPrice } = req.query;
        const filter = {};

        if (carModel) filter.carModel = new RegExp(carModel, "i");
        if (hostName) filter.hostName = new RegExp(hostName, "i");
        if (location) filter.location = new RegExp(location, "i");

        if (minRating || maxRating) {
            filter.rating = {};
            if (minRating) filter.rating.$gte = Number(minRating);
            if (maxRating) filter.rating.$lte = Number(maxRating);
        }

        if (minPrice || maxPrice) {
            filter.pricePerDay = {};
            if (minPrice) filter.pricePerDay.$gte = Number(minPrice);
            if (maxPrice) filter.pricePerDay.$lte = Number(maxPrice);
        }

        const stories = await AdminCarStory.find(filter).sort({ createdAt: -1 });
		res.status(200).json({ success: true, data: stories });
	} catch (error) {
		res.status(500).json({ success: false, message: error.message });
	}
};

// Get by ID
const getStoryById = async (req, res) => {
	try {
		const story = await AdminCarStory.findById(req.params.id);
		if (!story) return res.status(404).json({ success: false, message: "Not found" });
		res.status(200).json({ success: true, data: story });
	} catch (error) {
		res.status(400).json({ success: false, message: error.message });
	}
};

// Update
const updateStory = async (req, res) => {
	try {
        const updates = { ...req.body };
        if (req.files) {
            if (req.files.carImage && req.files.carImage[0]) {
                updates.carImage = await uploadFile(req.files.carImage[0].buffer);
            }
            if (req.files.hstImage && req.files.hstImage[0]) {
                updates.hstImage = await uploadFile(req.files.hstImage[0].buffer);
            }
        }

        const story = await AdminCarStory.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );
		if (!story) return res.status(404).json({ success: false, message: "Not found" });
		res.status(200).json({ success: true, data: story });
	} catch (error) {
		res.status(400).json({ success: false, message: error.message });
	}
};

// Delete
const deleteStory = async (req, res) => {
	try {
		const story = await AdminCarStory.findByIdAndDelete(req.params.id);
		if (!story) return res.status(404).json({ success: false, message: "Not found" });
		res.status(200).json({ success: true, message: "Deleted" });
	} catch (error) {
		res.status(400).json({ success: false, message: error.message });
	}
};

// No separate status field anymore, so remove status update endpoint

module.exports = {
	createStory,
	getStories,
	getStoryById,
	updateStory,
	deleteStory,
};


