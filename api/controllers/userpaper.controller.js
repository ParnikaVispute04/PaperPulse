// controllers/paperController.js

import userPaper from '../models/userpaper.model.js';

// Controller to fetch submitted papers by the logged-in user
export const getSubmittedPapers = async (req, res) => {
  try {
    const userId = req.query.userId; // Getting userId from query parameter
    if (!userId) {
      return res.status(400).json({ message: 'User ID not provided' });
    }

    // Fetch submitted papers from the database
    const papers = await userPaper.find({
      createdBy: userId,
      'submissionInfo.status': 'Submitted',
    });

    res.status(200).json({ papers });
  } catch (error) {
    console.error('Error fetching submitted papers:', error);
    res.status(500).json({ message: 'Error retrieving submitted papers' });
  }
};

// Controller to fetch new papers by the logged-in user
export const getNewPapers = async (req, res) => {
  try {
    const userId = req.query.userId; // Getting userId from query parameter
    if (!userId) {
      return res.status(400).json({ message: 'User ID not provided' });
    }

    // Fetch new papers from the database
    const papers = await userPaper.find({
      createdBy: userId,
      'submissionInfo.status': 'New',
    });

    res.status(200).json({ papers });
  } catch (error) {
    console.error('Error fetching new papers:', error);
    res.status(500).json({ message: 'Error retrieving new papers' });
  }
};

// Controller to fetch revised papers by the logged-in user
export const getRevisedPapers = async (req, res) => {
  try {
    const userId = req.query.userId; // Getting userId from query parameter
    if (!userId) {
      return res.status(400).json({ message: 'User ID not provided' });
    }

    // Fetch revised papers from the database
    const papers = await userPaper.find({
      createdBy: userId,
      'submissionInfo.status': 'Revised',
    });

    res.status(200).json({ papers });
  } catch (error) {
    console.error('Error fetching revised papers:', error);
    res.status(500).json({ message: 'Error retrieving revised papers' });
  }
};
