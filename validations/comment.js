const Joi = require('joi');
const { errorHandler } = require('../utils/helper');

exports.createComment = {
    params: Joi.object({
        postId: Joi.string().trim().regex(/^[0-9a-fA-F]{24}$/).required()
    }),
    payload: Joi.object({
        comment: Joi.string().trim().required(),
    }),
    failAction: errorHandler
}


exports.deleteComment = {
    params: Joi.object({
        commentId: Joi.string().trim().regex(/^[0-9a-fA-F]{24}$/).required()
    }),
    failAction: errorHandler
}