const mongoose = require('mongoose');

const commentSchema = mongoose.Schema({
    comment: { type: String, required: true },
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "post" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
},
    {
        timestamps: true, versionKey: false
    }
);

module.exports = mongoose.model('comment', commentSchema, 'comments');