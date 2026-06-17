import express from 'express';
import axios from 'axios';

const router = express.Router();


// Endpoint to get arXiv papers based on a search term
router.get('/search', async (req, res) => {
  const query = req.query.q || ''; // Get search query from request
  const arxivUrl = `http://export.arxiv.org/api/query?search_query=all:${encodeURIComponent(query)}&start=0&max_results=5`;

  try {
    const response = await axios.get(arxivUrl);
    // Parse XML response to JSON
    const jsonData = response.data; // Parsing the XML to JSON will be required
    res.json(jsonData);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch data from arXiv' });
  }
});

export default router;
