const POST = require('../controllers/post');
const POST_VALIDATION = require('../validations/post');

module.exports = [
    {
        method: "GET",
        path: "/post/list",
        options: {
            auth: "default",
            handler: POST.getAllPosts
        }
    },
    {
        method: "GET",
        path: "/post/{postId}",
        options: {
            auth: "default",
            handler: POST.getById,
            validate: POST_VALIDATION.getById
        }
    },
    {
        method: "POST",
        path: "/post/create",
        options: {
            auth: "default",
            handler: POST.createPost,
            validate: POST_VALIDATION.createPost
        }
    },
    {
        method: "PUT",
        path: "/post/{postId}",
        options: {
            auth: "default",
            handler: POST.updatePost,
            validate: POST_VALIDATION.updatePost
        }
    },
    {
        method: "DELETE",
        path: "/post/{postId}",
        options: {
            auth: "default",
            handler: POST.deletePost,
            validate: POST_VALIDATION.getById
        }
    },

]