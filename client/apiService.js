// services/apiService.js
import axios from 'axios';

export const getUserPapers = async (token) => {
  const response = await axios.get('/api/papers/user-papers', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};
