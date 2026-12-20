const Book = require("../models/book-model");

const getAllBooks = async (req, res) => {};
const getSingleBook = async (req, res) => {};
const addBook = async (req, res) => {
  try {
    const newBookData = req.body;
    const addedBook = await Book.create(newBookData);
    if (addedBook) {
      res.status(201).json({
        success: true,
        message: "Book added successfully",
        data: addedBook,
      });
    } 
  } catch (error) {
    console.log(error);
    if(error.name === "ValidationError") {
      res.status(400).json({
        success: false,
        message: "validation failed",
        //Object.values() is a built-in JavaScript method.
        //It extracts all the values from an object and returns them as an array.
        errors: Object.values(error.errors).map(errObject => errObject.message)
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    })
  }
};
const updateBook = async (req, res) => {};
const deleteBook = async (req, res) => {};

module.exports = {
  getAllBooks,
  getSingleBook,
  addBook,
  updateBook,
  deleteBook,
};
