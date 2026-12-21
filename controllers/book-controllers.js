const Book = require("../models/book-model");

//GET ALL BOOKS
const getAllBooks = async (req, res) => {
  try {
    const allBooks = await Book.find({});
    //return isn't mandatory every time you send a response.But using it is recommended.
    //it will terminate the controller fn after sending the response.
    //It's useful when you want to prevent subsequent code from executing.
    return res.status(200).json({
      success: true,
      message: allBooks.length
        ? "Books fetched successfully"
        : "No books found in collection",
      data: allBooks,
    });
  } catch (e) {
    console.error("Error fetching books: ", e);
    return res.status(500).json({
      success: false,
      message: "Internal server Error",
    });
  }
};

//GET SINGLE BOOK BY ID
const getSingleBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    //findById() returns the book object if it exists
    //otherwise returns 'null' if it can't match ID
    const bookDetails = await Book.findById(bookId);

    if (!bookDetails) {
      return res.status(404).json({
        success: false,
        message: "Book not found for this ID",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Book fetched successfully",
      data: bookDetails,
    });
  } catch (error) {
    console.log("Error fetching book:", error);
    //CastError occurs when we pass invalid ID format in the URL
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal server Error",
    });
  }
};

//ADD A NEW BOOK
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
    if (error.name === "ValidationError") {
      res.status(400).json({
        success: false,
        message: "validation failed",
        //Object.values() is a built-in JavaScript method.
        //It extracts all the values from an object and returns them as an array.
        errors: Object.values(error.errors).map(
          (errorObject) => errorObject.message,
        ),
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

//UPDATE A BOOK
const updateBook = async (req, res) => {
  try {
    const fieldsToBeUpdated = req.body;
    const bookId = req.params.id;
    const updatedBook = await Book.findByIdAndUpdate(bookId, fieldsToBeUpdated, {
      new: true,
      runValidators: true,
    });
    if(!updatedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found for this ID",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: updatedBook,
    })
  } catch (error) {
    console.log(error);
    if(error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    if(error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: Object.values(error.errors).map(errorObject => errorObject.message),
      })
    }
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

//DELETE A BOOK
const deleteBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    const deletedBook = await Book.findByIdAndDelete(bookId);
    //The method returns null if the requested ID can't match with any of our collection book's ID.
    //otherwise returns the deleted Book object
    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found for this ID",
        data: deletedBook,
      });
    }
    return res.status(200).json({
      success: true,
      message: "Book deleted successfully",
      data: deletedBook,
    });
  } catch (error) {
    console.log(error);
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  getAllBooks,
  getSingleBook,
  addBook,
  updateBook,
  deleteBook,
};
