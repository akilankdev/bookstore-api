const express = require('express');
const router = express.Router();
//import controllers
const {
  getAllBooks
  ,getSingleBook
  ,addBook
  ,updateBook
  ,deleteBook} = require('../controllers/book-controllers');
 
//Routes related to Books
router.get('/',(req,res) => {
  res.status(200).json({
    message: "Request received successfully",
  })
})
router.get('/get',getAllBooks);
router.get('/get/:id',getSingleBook);
router.post('/add',addBook);
router.put('/update/:id',updateBook);
router.delete('/delete/:id',deleteBook);

module.exports = router;