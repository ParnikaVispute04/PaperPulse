// In controllers/paperController.js
const Paper = require('../models/Paper');

// Fetch papers with minimal fields
exports.getPapersPreview = async (req, res) => {
  try {
    const papers = await Paper.find()
      .select('title author abstract') // Select only necessary fields
      .limit(20); // Limit number of papers to prevent large payloads
    res.status(200).json(papers);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving papers' });
  }
};

// Fetch full details for a single paper by ID
exports.getPaperById = async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id); // Fetch full document details
    if (!paper) {
      return res.status(404).json({ message: 'Paper not found' });
    }
    res.status(200).json(paper);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving paper' });
  }
};
