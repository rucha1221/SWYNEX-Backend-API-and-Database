const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const Note = require("../models/note.js");
const {isLoggedIn} = require("../middleware.js");
const noteController = require("../controllers/note.js");

router.get("/notes", isLoggedIn, wrapAsync(noteController.getNotes));

router.post("/notes", isLoggedIn, wrapAsync(noteController.postNotes));

router.get("/notes/:id", isLoggedIn, wrapAsync(noteController.getNotesById));

router.put("/notes/:id", isLoggedIn, wrapAsync(noteController.updateNote));

router.delete("/notes/:id", isLoggedIn, wrapAsync(noteController.deleteNote));


module.exports = router;