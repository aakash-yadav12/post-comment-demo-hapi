const COMMENT = require('../controllers/comment');
const COMMENT_VALIDATION = require('../validations/comment');

module.exports = [
    {
        method: "POST",
        path: "/post/comment/{postId}",
        options: {
            auth: "default",
            handler: COMMENT.creatCommnet,
            validate: COMMENT_VALIDATION.createComment
        }
    },
    {
        method: "DELETE",
        path: "/post/comment/{commentId}",
        options: {
            auth: "default",
            handler: COMMENT.deleteComment,
            validate: COMMENT_VALIDATION.deleteComment
        }
    }
]