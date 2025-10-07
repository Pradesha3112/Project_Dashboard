const express = require('express');
const router = express.Router();
const User = require('../models/user');

// 🟩 Update Project
router.post('/', async (req, res) => {
  try {
    const { projectname, projectaim, projectalgorithm, projectprogram, projectoutput } = req.body;
    const existingUser = await User.findOne({ projectname });
    if (!existingUser) {
      return res.status(404).json({ message: 'Project not found' });
    }
    existingUser.projectaim = projectaim;
    existingUser.projectalgorithm = projectalgorithm;
    existingUser.projectprogram = projectprogram;
    existingUser.projectoutput = projectoutput;
    await existingUser.save();
    res.status(200).json({ message: 'Project updated successfully ✅' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// 🟥 Delete Project
router.delete('/:projectname', async (req, res) => {
  try {
    const { projectname } = req.params;
    const deleted = await User.findOneAndDelete({ projectname });
    if (!deleted) {
      return res.status(404).json({ message: 'Project not found ❌' });
    }
    res.status(200).json({ message: 'Project deleted successfully 🗑️' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error deleting project' });
  }
});

module.exports = router;
