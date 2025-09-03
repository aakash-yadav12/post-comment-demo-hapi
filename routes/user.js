const USER = require('../controllers/user');
const USER_VALIDATION = require('../validations/user');

module.exports = [
    {
        method: "GET",
        path: "/user/profile",
        options: {
            auth: 'default',
            handler: USER.profile,
        },
    },
    {
        method: 'POST',
        path: '/user/signup',
        handler: USER.signup,
        options: { validate: USER_VALIDATION.signup }
    },
    {
        method: 'POST',
        path: '/user/signin',
        handler: USER.signin,
        options: { validate: USER_VALIDATION.signin }
    },
    {
        method: "PUT",
        path: "/user/updateUser",
        options: {
            auth: "default",
            handler: USER.updateUser,
            validate: USER_VALIDATION.updateUser
        }
    },
];
