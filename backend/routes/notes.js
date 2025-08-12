const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const fetchuser = require('../middleware/fetchuser');
const { body, validationResult } = require('express-validator');

// ROUTE 1: Get All the Notes using: GET "api/auth/fetchallnotes". Login required
router.get('/fetchallnotes', fetchuser, async (req, res) => {
    try {
        const note = await Note.find({ user: req.user.id });
        res.json(note)
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})

// ROUTE 2: Add a new Note using: POST "api/auth/addnote". Login required
router.post('/addnote', fetchuser, [
    body('title', 'Enter a valid title').isLength({ min: 3 }),
    body('description', 'Description must be atleast 5 characters').isLength({ min: 5 })
], async (req, res) => {
    const { title, description, tag } = req.body;

    // If there are errors, return Bad request and the errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        /*
            Create a new note object and save it to the database.
            
            The 'new Note().save()' method is used to create a note instance
            and save it manually, which gives us more control over the instance
            before saving it (e.g., adding custom validation, modifying before saving).

            Alternatively, you could use the 'Note.create()' method, which combines
            both object creation and saving in one step, like this:
            
            const savedNote = await Note.create({
                title,
                description,
                tag,
                user: req.user.id
            });

            The 'create()' method is more concise and efficient when you don't need
            to manipulate the note before saving it.
        */
        const note = new Note({
            title,
            description,
            tag,
            user: req.user.id
        })
        const savedNote = await note.save();

        res.json(savedNote)
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }

})

// ROUTE 3: Update an existing Note using: PUT "api/notes/updatenote/:id". Login required
router.put('/updatenote/:id', fetchuser, async (req, res) => {
    const { title, description, tag } = req.body;

    // Create a newNote object
    const newNote = {};
    if (title) { newNote.title = title };
    if (description) { newNote.description = description };
    if (tag) { newNote.tag = tag };
    
    try {
        // Find the note to be updated and update it
        let note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).send("Not Found");
        }
    
        // Allow updation if user owns this Note
        if (note.user.toString() !== req.user.id) {
            return res.send(401).send("Not Allowed");
        }
    
        note = await Note.findByIdAndUpdate(req.params.id, { $set: newNote }, { new: true })
    
        res.json({ note });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})

// ROUTE 4: Delete an existing Note using: DELETE "api/notes/deletenote/:id". Login required
router.delete('/deletenote/:id', fetchuser, async (req, res) => {
    try {
        // Find the note to be deleted and delete it
        let note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).send("Not Found");
        }
    
        // Allow deletion if user owns this Note
        if (note.user.toString() !== req.user.id) {
            return res.send(401).send("Not Allowed");
        }
    
        note = await Note.findByIdAndDelete(req.params.id)
    
        res.json({
            "Success": "Note has been deleted",
            note : note
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})

module.exports = router