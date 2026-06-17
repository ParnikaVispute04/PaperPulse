import express from 'express';
import Paper from '../models/paper.model.js'; // Adjust the path as necessary

const router = express.Router();

// Search papers based on a query
router.get('/search', async (req, res) => {

  const { query } = req.query;

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const skip = (page - 1) * limit;

  try {

    const filter = {
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { author: { $regex: query, $options: 'i' } },
        { summary: { $regex: query, $options: 'i' } }
      ]
    };

    const papers = await Paper.find(filter)
      .skip(skip)
      .limit(limit);

    const total = await Paper.countDocuments(filter);

    res.json({
      papers,
      total,
      page,
      totalPages: Math.ceil(total / limit)
    });

  } catch(error) {

    console.log(error);

    res.status(500).json({
      message: "Error fetching papers"
    });

  }

});


// Endpoint to fetch a minimal preview of papers (title, author, summary)
router.get('/preview', async (req, res) => {
  try {
    const papers = await Paper.find()
      .select('title author summary') // Select only essential fields for preview
      .limit(20); // Optional: limit the number of documents
    res.status(200).json(papers);
  } catch (error) {
    console.error("Error retrieving paper previews:", error);
    res.status(500).json({ message: 'Error retrieving paper previews' });
  }
});

// Endpoint to fetch full details of a single paper by ID
router.get('/:id', async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id); // Fetch full document details
    if (!paper) {
      return res.status(404).json({ message: 'Paper not found' });
    }
    res.status(200).json(paper);
  } catch (error) {
    console.error("Error retrieving paper:", error);
    res.status(500).json({ message: 'Error retrieving paper' });
  }
});

export default router;
