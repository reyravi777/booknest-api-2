const Joi = require('joi');

const bookSchema = Joi.object({
    title: Joi.string().min(1).max(255).required(),
    author: Joi.string().min(1).max(255).required(),
    description: Joi.string().allow('', null),
    publishedYear: Joi.number().integer().min(0).max(new Date().getFullYear()),
});

const validateBook = (req, res, next) => {
    const { error } = bookSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
};

module.exports = { validateBook };