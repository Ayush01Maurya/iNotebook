const mongoose = require('mongoose');
const mongoURI = "mongodb://localhost:27017/iNotebook" // must be written in .env file

const connectToMongo = () => {
    mongoose.connect(mongoURI) //  mongoURI must be written from .env file by writing process.mongoURI
    console.log("Connected to Mongo Successfully");
}

module.exports = connectToMongo;