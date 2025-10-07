const express = require('express');
const router = express.Router();
const User = require('../models/user');

router.post('/', async (req, res) => {
  const { projectname, projectaim, projectalgorithm, projectprogram, projectoutput } = req.body;

  // Backend validation: projectname is required
  if (!projectname || projectname.trim() === "") {
    return res.status(400).json({ message: "Project name is required" });
  }

  try {
    // Check if project already exists
    const existingUser = await User.findOne({ projectname });
    if (existingUser) {
      return res.status(409).json({ message: "Project already exists" });
    }

    // Create and save new project
    const newUser = new User({
      projectname,
      projectaim,
      projectalgorithm,
      projectprogram,
      projectoutput,
    });

    await newUser.save();
    res.status(201).json({ message: "Project added successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
