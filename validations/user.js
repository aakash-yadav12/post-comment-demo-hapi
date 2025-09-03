const Joi = require('joi');
const { errorHandler } = require('../utils/helper');

exports.signup = {
    payload: Joi.object({
        firstName: Joi.string().trim().min(3).max(30).required(),
        lastName: Joi.string().trim().min(3).max(30).required(),
        email: Joi.string().trim().email().required(),
        password: Joi.string().trim().min(6).max(20).required(),
    }),
    failAction: errorHandler
}

exports.signin = {
    payload: Joi.object({
        email: Joi.string().trim().email().required(),
        password: Joi.string().trim().min(6).max(20).required(),
    }),
    failAction: errorHandler
}

exports.updateUser = {
    payload: Joi.object({
        firstName: Joi.string().trim().min(3).max(30).required(),
        lastName: Joi.string().trim().min(3).max(30).required(),
        password: Joi.string().trim().min(6).max(20).required(),
    }),
    failAction: errorHandler
}

exports.getById = {
    params: Joi.object({
        id: Joi.string().trim().pattern(/^[0-9a-fA-F]{24}$/).required()
    }),
    failAction: errorHandler
}