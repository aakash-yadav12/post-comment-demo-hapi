const POST = require('../models/post');
const COMMENT = require('../models/comment');

const getAllPosts = async (req, h) => {
    try {
        const posts = await POST.aggregate([
            {
                $match: { isDeleted: false }
            },
            {
                $lookup: {
                    from: "comments", // MongoDB collection
                    localField: "_id",
                    foreignField: "postId",
                    as: "comments",
                    pipeline: [
                        { $match: { isDeleted: false } },
                        {
                            $lookup: {
                                from: "users", // users collection
                                localField: "userId",
                                foreignField: "_id",
                                as: "user",
                                pipeline: [
                                    { $project: { firstName: 1, _id: 0 } }
                                ]
                            }
                        },
                        {
                            $project: {
                                comment: 1,
                                createdAt: 1,
                                user: { $arrayElemAt: ["$user.firstName", 0] }
                            }
                        },
                        { $sort: { createdAt: -1 } }
                    ]
                }
            },
            {
                $project: {
                    _id: 1,
                    title: 1,
                    content: 1,
                    author: 1,
                    createdAt: 1,
                    comments: 1
                }
            },
            {
                $sort: { createdAt: -1 }
            }
        ]);

        return h.response({
            message: "Fetched all posts.",
            data: posts
        }).code(200);

    } catch (error) {
        console.log("Error in getAllPosts API :- ", error);
        return h.response({
            message: "Something went wrong."
        }).code(500);
    }
};


const getById = async (req, h) => {
    try {
        const { postId } = req.params;

        const post = await POST.findOne({ _id: postId, isDeleted: false });
        if (!post) return h.response({ message: "Post not found." }).code(404);

        const comments = await COMMENT.find({ postId: postId, isDeleted: false }).populate('userId', "firstName").select('comment').sort({ createdAt: -1 });

        return h.response({ message: "fetched post.", data: { post, comments } }).code(200);
    } catch (error) {
        console.log("Error in getById post :- ", error);
        return h.response({ message: "Something went wrong." }).code(500);
    }
}

const createPost = async (req, h) => {
    try {
        const { id } = req.auth.credentials.user;
        const { content, title } = req.payload;

        const newPost = {
            content,
            title,
            author: id
        }

        POST.create(newPost);
        return h.response({ message: "Post created successfully!" }).code(200);
    } catch (error) {
        console.log("Error in createPost :- ", error)
        return h.response({ message: "Something went wrong." }).code(500);
    }
}

const updatePost = async (req, h) => {
    try {
        const { id } = req.auth.credentials.user;
        const { params: { postId }, payload: { content, title } } = req;

        const post = await POST.findOne({ _id: postId, author: id, isDeleted: false });
        if (!post) return h.response({ message: "Post not found." }).code(404);

        const payload = {
            content,
            title
        }

        await POST.updateOne({ _id: postId }, payload);
        return h.response({ message: "Post updated." }).code(200);
    } catch (error) {
        console.log("Error in updatePost :- ", error);
        h.response({ message: "Something went wrong." }).code(500);
    }
}


const deletePost = async (req, h) => {
    try {
        const { id } = req.auth.credentials.user;
        const { postId } = req.params;

        const post = await POST.findOne({ _id: postId, author: id, isDeleted: false });
        if (!post) return h.response({ message: "Post not found." }).code(404);

        post.isDeleted = true;
        post.deletedAt = Date.now()

        post.save();
        return h.response({ message: "Post deleted." }).code(200);
    } catch (error) {
        console.log("Error in deletePost :- ", error);
        return h.response({ message: "Something went wrong." }).code(500);
    }
}

module.exports = { createPost, getAllPosts, getById, updatePost, deletePost }