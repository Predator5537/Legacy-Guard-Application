const express = require('express');
const router = express.Router();
const Beneficiary = require('../models/Beneficiary');
const auth = require('../middleware/auth');
const multer = require('multer');
const upload = multer(); // in-memory storage

router.post('/', auth, upload.single('govId'), async (req, res) => {
  try {
    const {
      lockerId,
      beneficiaryName,
      relationship,
      expirationDate,
      attorneyName,
      attorneyExperience,
      attorneyLawFirm,
      attorneyPhotoUrl
    } = req.body;

    if (req.file && req.file.mimetype !== 'application/pdf') {
      return res.status(400).json({ error: 'Only PDF files are allowed for Government ID.' });
    }

    const newBeneficiary = new Beneficiary({
      lockerId,
      beneficiaryName,
      relationship,
      expirationDate,
      attorney: attorneyName ? {
        name: attorneyName,
        experience: attorneyExperience,
        lawFirm: attorneyLawFirm,
        photoUrl: attorneyPhotoUrl,
      } : null,
      govId: req.file ? req.file.buffer : null,
      ownerId: req.user.id,
    });

    await newBeneficiary.save();
    res.status(201).json(newBeneficiary);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add beneficiary' });
  }
});

module.exports = router;
