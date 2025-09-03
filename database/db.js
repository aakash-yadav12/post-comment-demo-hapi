const mongoose = require('mongoose');
const config = require('config');

const db_url = config.has('SERVER.DB_URL') ? config.get('SERVER.DB_URL') : 'mongodb://localhost:27017/myDatabase'

exports.connect = async () => {
    try {
        await mongoose.connect(db_url);
        console.log('Database connected successfully!');
    } catch (error) {
        console.log("Error in Database connection :-", error);
    }
}