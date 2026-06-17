// services/arxivService.js
import axios from 'axios';

export const fetchArxivPapers = async (query) => {
  const response = await axios.get(`/api/arxiv/search?q=${query}`);
  return response.data;
};
