const config = require('config');
const jwt = require('jsonwebtoken');
const USER = require('../models/user');
const { comparePassword, hashPassword } = require('../utils/hashPassword');
const SECRET_KEY = config.get('SERVER.SECRET_KEY');
const EXPIRY_TOKEN = config.get('SERVER.EXPIRED_TOKEN');


const profile = async (req, h) => {
    try {
        console.log(req.auth.credentials);
        return h.response({ message: "Welcome to your profile." }).code(200);
    } catch (error) {
        console.log("Error in profile :-", error);
        return h.response({ message: "Something went wrong" }).code(500);
    }
}

const signup = async (req, h) => {
    try {
        const { firstName, lastName, email, password } = req.payload;

        const existingUser = await USER.findOne({ email, isDeleted: false });
        if (existingUser) return h.response({ message: "user is already exixsts." }).code(409);

        const newUser = { firstName, lastName, email, password };

        await USER.create(newUser);
        return h.response({ message: "signup successfully!" }).code(200);
    } catch (error) {
        console.log('Error in signup:- ', error);
        return h.response({ message: 'Something went wrong' }).code(500);
    }
}

const signin = async (req, h) => {
    try {
        const { email, password } = req.payload;

        const user = await USER.findOne({ email, isDeleted: false });
        if (!user) return h.response({ message: "user not found." }).code(404);

        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) return h.response({ message: "invailid password." }).code(404);

        const token = await jwt.sign({ id: user._id }, SECRET_KEY, { expiresIn: EXPIRY_TOKEN });

        return h.response({ message: "signin successfully!", token }).code(200);
    } catch (error) {
        console.log('Error in signin:- ', error);
        return h.response({ message: 'Something went wrong' }).code(500);
    }
}

const updateUser = async (req, h) => {
    try {
        const { id } = req.auth.credentials.user;
        const { firstName, lastName, password } = req.payload;

        const user = await USER.findOne({ _id: id, isDeleted: false });
        if (!user) return h.response({ message: "user not found" }).code(404);
        const hashedPassword = await hashPassword(password);

        const updatePayload = {
            firstName,
            lastName,
            password: hashedPassword
        }

        await USER.updateOne({ _id: id }, updatePayload)
        user.save();
        return h.response({ message: "user updated successfully!" }).code(200);
    } catch (error) {
        console.log("Error in updateUser :-", error);
        return h.response({ message: "Something went wrong" }).code(500);
    }
}



module.exports = { signup, signin, updateUser, profile }