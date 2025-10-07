const express = require('express');
const router = express.Router();
const UserModel = require('../models/user');

router.post('/', async (req, res) => {
    const { projectname } = req.body;

    try {
        const user = await UserModel.findOne({ projectname });
        if (!user) {
            return res.status(401).json({ message: 'Project name is wrong' });
        }

        const userid = user.id;
        const projectaim = user.projectaim;
        const projectalgorithm = user.projectalgorithm;
        const projectprogram = user.projectprogram;
        const projectoutput = user.projectoutput;

        res.status(200).json({
            message: 'Project successful',
            userId: userid,
            projectname,
            projectaim,
            projectalgorithm,
            projectprogram,
            projectoutput
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
