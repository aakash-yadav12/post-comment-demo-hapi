const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    content: { type: String, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
    title: { type: String, required: true },
    isDeleted: { type: Boolean, default: false },
},
    {
        timestamps: true, versionKey: false
    }
);

module.exports = mongoose.model('post', postSchema, 'posts');