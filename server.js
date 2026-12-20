const express = require("express");
require("dotenv").config();
const connectDB = require("./database/database");
const { connect } = require("mongoose");

const app = express();

const PORT = process.env.PORT;

//middleware - parses incoming JSON to JS objects
app.use(express.json());

const startServer = async () => {
  try {
    //Connect to MongoDB
    await connectDB();
    //start server
    app.listen(PORT, () => {
      console.log("Server is now running on PORT ", PORT);
    });
  } catch (error) {
    console.log("Failed to Start server: ", error);
    // process.exit(1) Terminates the entire Node.js process with an error exit code.
    //we dont want the node.js process keep 
    //running if mongoDB connection or server connection fails.
    process.exit(1);
  }
};
startServer();
