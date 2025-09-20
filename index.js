const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

const userRoutes = require("./routes/userRoutes");
const carRoutes = require("./routes/carRoutes");
const adminCarRoutes = require("./routes/AdminCar");
const adminCarStoryRoutes = require("./routes/adminCarStoryRoutes");
const adminOfferRoutes = require("./routes/AdminOffer");
const adminBannerRoutes = require("./routes/AdminBanner");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/user", userRoutes);
app.use("/api/car", carRoutes);
app.use("/api/adminCar", adminCarRoutes);
app.use("/api/adminCarStory", adminCarStoryRoutes);
app.use("/api/adminOffer", adminOfferRoutes);
app.use("/api/adminBanner", adminBannerRoutes);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_CONNECTION_STRING);
        console.log("MongoDB connected successfully.");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error.message);
        process.exit(1);
    }
};

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
});
