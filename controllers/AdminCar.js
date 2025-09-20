// controllers/adminCarController.js
const AdminCar = require("../models/AdminCar");

// Create Car
const createCar = async (req, res) => {
    try {
        const newCar = new AdminCar(req.body);
        await newCar.save();
        res.status(201).json({ success: true, message: "Car created successfully", data: newCar });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to create car", error: error.message });
    }
};

// Get All Cars
const getAllCars = async (req, res) => {
    try {
        const cars = await AdminCar.find();
        res.status(200).json({ success: true, data: cars });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch cars", error: error.message });
    }
};

// Get Car by ID
const getCarById = async (req, res) => {
    try {
        const car = await AdminCar.findById(req.params.id);
        if (!car) return res.status(404).json({ success: false, message: "Car not found" });

        res.status(200).json({ success: true, data: car });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch car", error: error.message });
    }
};

// Update Car
const updateCar = async (req, res) => {
    try {
        const updatedCar = await AdminCar.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedCar) return res.status(404).json({ success: false, message: "Car not found" });

        res.status(200).json({ success: true, message: "Car updated successfully", data: updatedCar });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to update car", error: error.message });
    }
};

// Delete Car
const deleteCar = async (req, res) => {
    try {
        const deletedCar = await AdminCar.findByIdAndDelete(req.params.id);
        if (!deletedCar) return res.status(404).json({ success: false, message: "Car not found" });

        res.status(200).json({ success: true, message: "Car deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to delete car", error: error.message });
    }
};

// Export all controllers
module.exports = {
    createCar,
    getAllCars,
    getCarById,
    updateCar,
    deleteCar,
};
