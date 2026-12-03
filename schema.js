const joi = require("joi");

const noteSchema = joi.object({
    note: joi.object({
        title: joi.string().required(),
        content: joi.string().required(),
    }).required(),
})

module.exports = noteSchema;