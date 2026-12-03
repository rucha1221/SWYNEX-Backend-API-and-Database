const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const Note = require("../models/note.js");
const {isLoggedIn} = require("../middleware.js");

router.get("/notes", isLoggedIn, wrapAsync(async (req, res) => {
    const { title } = req.query;

    const filter = {
        user: req.user._id
    };

    if(title){
        filter.title = { $regex: title, $options: "i" };
    }

    const notes = await Note.find(filter);

    res.json(notes);
}));

router.post("/notes", isLoggedIn, wrapAsync(async(req, res)=>{
    const {title, content} = req.body;
    const id = req.user._id;

    if(!title || !content){
        return res.status(400).json({message: "All fields are required"});
    }

    const newNote = new Note({
        user: id,
        title,
        content
    });

    await newNote.save();
    res.status(201).json({message: "Note created"});
}));

router.get("/notes/:id", isLoggedIn, wrapAsync(async(req, res)=>{
    const {id} = req.params;

    const note = await Note.findById(id);

    res.send(note);
}));

router.put("/notes/:id", isLoggedIn, wrapAsync(async(req, res)=>{
    const {title, content} = req.body;
    const id = req.params.id;

    if(!title || !content){
        return res.status(400).json({message: "All fields are required"});
    }

    const note = await Note.findOne({
        _id: id,
        user: req.user._id
    });

    if(!note){
        return res.status(404).json({message: "Note not found"});
    }

    note.title = title;
    note.content = content;

    await note.save();

    res.status(200).json({message: "Note Updated successfully"});
}));

router.delete("/notes/:id", isLoggedIn, wrapAsync(async(req, res)=>{
    const id = req.params.id;

    const note = await Note.findOne({
        _id: id,
        user: req.user._id
    });

    if(!note){
        return res.status(404).json({message: "Note not found"});
    }

    await Note.deleteOne({
        _id: id,
        user: req.user._id
    });

    res.status(200).json({message: "Note deleted"});

}));


module.exports = router;