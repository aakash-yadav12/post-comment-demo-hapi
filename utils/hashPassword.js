const bcrypt = require('bcrypt');

exports.hashPassword = async (password) => {
    try {
        const salt = await bcrypt.genSalt(10);
        return await bcrypt.hash(password, salt);
    } catch (error) {
        console.log("Error in hashPassword:", error)
    }
}

exports.comparePassword = async (password, hashPassword) => {
    try {
        return await bcrypt.compare(password, hashPassword)
    } catch (error) {
        console.log("Error in comparePassword:", error)
    }
}