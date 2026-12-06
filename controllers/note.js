const User = require("../models/user.js");
const Note = require("../models/note.js");
const express = require("express");

module.exports.getNotes = async (req, res) => {
    const { title } = req.query;

    const filter = {
        user: req.user._id
    };

    if(title){
        filter.title = { $regex: title, $options: "i" };
    }

    const notes = await Note.find(filter);

    res.json(notes);
}

module.exports.postNotes = async(req, res)=>{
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
}

module.exports.getNotesById = async (req, res) => {
    const { id } = req.params;

    const note = await Note.findOne({
        _id: id,
        user: req.user._id
    });

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    res.status(200).json(note);
};

module.exports.updateNote = async(req, res)=>{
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
}

module.exports.deleteNote = async(req, res)=>{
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

}

