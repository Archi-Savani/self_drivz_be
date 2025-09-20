const mongoose = require("mongoose");

const adminCarSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        vehicleNumber: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        price: {
            type: Number,
            required: true,
        },
        ownerName: {
            type: String,
            required: true,
            trim: true,
        },
        phoneNumber: {
            type: String,
            required: true,
            trim: true,
        },
        location: {
            type: String,
            required: true,
            trim: true,
        },
        status: {
            type: String,
            enum: ["active", "complete", "pending", "cancelled"],
            default: "pending",
        },
        date: {
            from: { type: Date, required: true },
            to: { type: Date, required: true },
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("AdminCar", adminCarSchema);
