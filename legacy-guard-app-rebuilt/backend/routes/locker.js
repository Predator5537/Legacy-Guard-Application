const express = require('express');
const router = express.Router();
const Locker = require('../models/Locker');
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
// Setup multer storage

const storage = multer.memoryStorage();
const upload = multer({ storage });


router.post('/', auth, upload.single('documents'),async (req, res) => {
  try {

    console.log('Incoming Body:', req.body);

    const { name, description } = req.body;
    const passwords = JSON.parse(req.body.passwords || '[]');
    const usernames = JSON.parse(req.body.usernames || '[]');
    const loginUrls = JSON.parse(req.body.loginUrls || '[]');
    let documents = null;
    if (req.file) {
      documents = {
        filename: req.file.originalname,
        contentType: req.file.mimetype,
        data: req.file.buffer,  // ✅ store binary data here
      };
    }
    const locker = new Locker({
      name,
      description,
      passwords,
      usernames,
      loginUrls,
      documents,
      ownerId: req.user.id,
      ownerEmail: req.user.email, 
    });
    await locker.save();
    res.status(201).json(locker);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create locker' });
  }
});

router.get('/', auth, async (req, res) => {
  const lockers = await Locker.find({ ownerId: req.user.id });
  res.json(lockers);
});

router.get('/:id', auth, async (req, res) => {
  try {
    const locker = await Locker.findById(req.params.id);
    if (!locker) return res.status(404).json({ error: 'Locker not found' });
    res.json(locker);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
