const express = require("express");
const router = express.Router();
const { createCar, getAllCars, getCarById, updateCar, deleteCar } = require("../controllers/AdminCar");


const { auth, requireAdmin } = require("../middlewares/auth");

// All routes: must be authenticated AND admin
router.post("/", auth, requireAdmin, createCar);
router.get("/", auth, requireAdmin, getAllCars);
router.get("/:id", auth, requireAdmin, getCarById);
router.put("/:id", auth, requireAdmin, updateCar);
router.delete("/:id", auth, requireAdmin, deleteCar);

module.exports = router;
