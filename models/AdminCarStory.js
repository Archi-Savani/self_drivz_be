const mongoose = require("mongoose");

const adminCarStorySchema = new mongoose.Schema(
	{
		carModel: {
			type: String,
			required: true,
			trim: true,
		},
		carImage: {
			type: String, // Cloudinary URL
		},
		hostName: {
			type: String,
			required: true,
			trim: true,
		},
		hstImage: {
			type: String, // Cloudinary URL
		},
		pricePerDay: {
			type: Number,
			required: true,
			min: 0,
		},
		location: {
			type: String,
			required: true,
			trim: true,
		},
		rating: {
			type: Number,
			min: 0,
			max: 5,
			default: 0,
		},
		trips: {
			type: Number,
			default: 0,
			min: 0,
		},
		customerName: {
			type: String,
			trim: true,
		},
		review: {
			type: String,
			trim: true,
		},
		subReview: {
			type: String,
			trim: true,
		},
	},
	{ timestamps: true }
);

module.exports = mongoose.model("AdminCarStory", adminCarStorySchema);


