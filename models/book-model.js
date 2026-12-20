const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Book title is required"],
    trim: true,
    minlength: [3, "Book title must contain atleast 3 characters"],
    maxlength: [50, "Book title cannot exceed 50 characters"],
  },
  author: {
    type: String,
    required: [true, "Author name is required"],
    trim: true,
    minlength: [3, "Author name must contain atleast 3 characters"],
    maxlength: [50, "Author name cannot exceed 50 characters"],
  },
  year: {
    type: Number,
    required: [true, "Publication year is required"],
    min: [1000, "Year must be atleast 1000"],
    max: [new Date().getFullYear(), "Year cannot be in the future"],
  },
},
//timestamps will automatically create createdAt and updatedAt fields for us.
{timestamps: true});

//Book model will be used in controller file to make CRUD operations
module.exports = mongoose.model("Book", BookSchema);
