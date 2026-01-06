const mongoose = require('mongoose')
require('dotenv').config(); 

// define the mongodb connection url
//const mongodbURL = 'mongodb://localhost:27017/hotels'


const mongodbURL = process.env.MONGODB_URL;
mongoose.connect(mongodbURL)

const db = mongoose.connection

db.on('connected', () => {
    console.log("MongoDB connected")
})

db.on('disconnected', () => {
    console.log("MongoDB disconnected")
})

db.on('error', (err) => {
    console.log("MongoDB error:", err)
})

module.exports = db
