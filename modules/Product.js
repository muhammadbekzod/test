const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    people: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    descriptionOne: String,
    descriptionTwo: String,
    descriptionThree: String,
  },
  { timestamps: true }
);
module.exports = mongoose.model("Product", productSchema);
