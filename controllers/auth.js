const express = require("express");
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");

module.exports.getSignup = (req, res) => {
    res.send("Signup");
}

module.exports.postSignup = async (req, res, next) => {
    try {
        const { email, username, password } = req.body;

        if (!email || !username || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({message: "Incorrect email format"});
        }

        const newUser = new User(
            {
                email, username
            }
        );

        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }

            // res.redirect("/notes");
            res.status(201).json({ message: "Signed up successfully" });
        })
    }
    catch (err) {
        if (err.name === "UserExistsError") {
            return res.status(409).json({ message: "User already exists" });
        }
        next(err);
    }
}

module.exports.getLogin = (req, res) => {
    res.send("Login");
}

module.exports.postLogin = (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {

        if (err) {
            return next(err);
        }

        if (!user) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        req.login(user, (err) => {
            if (err) {
                return next(err);
            }

            res.status(200).json({
                message: "Logged in successfully"
            });
        });

    })(req, res, next);
}

module.exports.postLogout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        // res.redirect("/login");
        res.status(200).json({ message: "Logged out Successfully" });
    });
}