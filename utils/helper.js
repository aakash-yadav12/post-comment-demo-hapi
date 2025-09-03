exports.errorHandler = async (req, h, error) => {
    return h.response({ error: error.details[0].message }).code(400).takeover();
}