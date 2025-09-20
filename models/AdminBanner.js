// models/AdminBanner.js
const mongoose = require("mongoose");

const adminBannerSchema = new mongoose.Schema(
    {
        bannerImage: {
            type: String, // store image URL or file path
            required: true,
            trim: true,
        },
        title: {
            type: String,
            required: true,
            trim: true,
        },
        subtitle: {
            type: String,
            trim: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("AdminBanner", adminBannerSchema);
