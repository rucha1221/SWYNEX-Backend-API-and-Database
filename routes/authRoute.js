const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const authController = require("../controllers/auth.js");

router.get("/signup", authController.getSignup);

router.post("/signup", wrapAsync(authController.postSignup));

router.get("/login", authController.getLogin);

// router.post("/login", passport.authenticate("local",
//     { failureRedirect: "/login", failureFlash: true }),
//     (req, res) => {

//         // res.redirect("/notes");
//         res.status(200).json({message: "Logged in successfully"});
// });

router.post("/login", authController.postLogin);

router.post("/logout", authController.postLogout);

module.exports = router;
