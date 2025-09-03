const Joi = require('joi');
const { errorHandler } = require('../utils/helper');

exports.createPost = {
    payload: Joi.object({
        content: Joi.string().trim().required(),
        title: Joi.string().trim().required(),
    }),
    failAction: errorHandler
}

exports.getById = {
    params: Joi.object({
        postId: Joi.string().trim().regex(/^[0-9a-fA-F]{24}$/).required()
    }),
    failAction: errorHandler
}

exports.updatePost = {
    params: Joi.object({
        postId: Joi.string().trim().regex(/^[0-9a-fA-F]{24}$/).required()
    }),
    payload: Joi.object({
        content: Joi.string().trim().optional(),
        title: Joi.string().trim().optional(),
    }),
    failAction: errorHandler
}