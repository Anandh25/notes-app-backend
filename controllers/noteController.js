const Note = require("../models/noteModel");

// 1. Create note

exports.createNote = async (req, res) => {
  const note = await Note.create({
    title: req.body.title,
    content: req.body.content,
    user: req.user._id,
  });

  res.status(201).json({
    status: "success",
    message: "Note created successfully",
    note,
  });
};

// 2. Getmy notes

exports.getMyNote = async (req, res) => {
  const notes = await Note.find({ user: req.user._id });
  res.status(200).json({
    status: "success",
    result: notes.length,
    notes,
  });
};

// 3. Update notes

exports.updateNote = async (req, res) => {
  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true, runValidators: true },
  );

  // If note note found
  if (!note) {
    return res.status(404).json({
      status: "fail",
      message: "Note not found or you are not authorized",
    });
  }
  res.status(200).json({
    status: "success",
    note,
  });
};

// 4. Delete notes

exports.deleteNote = async (req, res) => {
  const note = await Note.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!note) {
    return res.status(404).json({
      status: "fail",
      message: "Note not found or you are not authorized!",
    });
  }
  res.status(204).json({
    status: "success",
    message: "Note deleted",
  });
};
