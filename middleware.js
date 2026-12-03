const Note = require("./models/note.js");
const {noteSchema} = require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");

module.exports.isLoggedIn = (req, res, next) =>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        return res.status(401).json({
            success: false,
            message: "Please login first."
        });
    }
    next();
}

module.exports.validateNote = (req, res, next) =>{
    let {error} = noteSchema.validate(req.body);

    if(error){
        let errMsg = error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    else{
        next();
    }
}