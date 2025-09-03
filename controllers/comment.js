const POST = require('../models/post');
const COMMENT = require('../models/comment');

const creatCommnet = async (req, h) => {
    try {
        const { id } = req.auth.credentials.user;
        const { payload: { comment }, params: { postId } } = req;

        const post = await POST.findOne({ _id: postId, isDeleted: false });
        if (!post) return h.response({ message: "Post not found" }).code(404);

        const newComment = {
            comment,
            postId,
            userId: id
        }

        await COMMENT.create(newComment);
        return h.response({ message: "Commnet created successfully!" }).code(200);
    } catch (error) {
        console.log("Error in createComment :- ", error);
        return h.response({ message: "Something went wrong." }).code(500);
    }
}

const deleteComment = async (req, h) => {
    try {
        const { id } = req.auth.credentials.user;
        const { commentId } = req.params;

        const comment = await COMMENT.findOne({ _id: commentId, userId: id, isDeleted: false });
        if (!comment) return h.response({ message: "Comment not found" }).code(404);

        comment.isDeleted = true;
        comment.deletedAt = Date.now();

        await comment.save();
        return h.response({ message: "Commnet deleted." }).code(200);
    } catch (error) {
        console.log("Error in deleteComment :- ", error);
        return h.response({ message: "Something went wrong." }).code(500);
    }
}

module.exports = { creatCommnet, deleteComment }