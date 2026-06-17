import React, { useState, useEffect, useCallback } from 'react';
import './Browse.css';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

const Browse = () => {
  const [topics, setTopics] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedTopic, setSelectedTopic] = useState(null);
  //const limit = 10; // Number of items per batch

  const location = useLocation();

  // Fetch a batch of topics from the arXiv API
  const fetchTopicsBatch = async (query, pageNo = 1) => {
    setLoading(true);

    try {
      const response = await axios.get(
        `/api/papers/search?query=${query}&page=${pageNo}&limit=10`
      );

      const data = response.data.papers.map((paper) => ({
        title: paper.title,
        author: paper.author,
        datePublished: `${paper.day}/${paper.month}/${paper.year}`,
        categories: paper.tag,
        summary: paper.summary,
        documentUrl:  paper.link?.match(/http:\/\/arxiv.org\/pdf\/[^']+/)?.[0]
      }));

      setTopics(data);

        setTotalPages(response.data.totalPages);

    } catch (error) {
      console.error("Failed to fetch papers:", error);

    } finally {
      setLoading(false);
    }
  };

  // Handle search changes, reset offset and topics
  const handleSearchChange = (e) => {
  const value = e.target.value;

  setSearchQuery(value);
  setPage(1);

  fetchTopicsBatch(value, 1);
  };

  

  // Extract the searchTerm from the URL query and set it
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchTermFromUrl = urlParams.get('searchTerm');
    if (searchTermFromUrl) {
      setSearchQuery(searchTermFromUrl);
      fetchTopicsBatch(searchTermFromUrl, 1); // Fetch initial batch based on URL search term
    }
  }, [location.search]);

  return (
    <div className="browse-container">
      

      <div className="browse-right">
        <h1>Browse Research Topics</h1>
        <input 
          type="text" 
          id="search" 
          placeholder="Search topics..." 
          value={searchQuery} 
          onChange={handleSearchChange} 
        />
        
        <table id="topics-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>author</th>
              <th>Date Published</th>
              <th>Category</th>
              <th>View More</th>
            </tr>
          </thead>
          <tbody id="topics-body">
            {topics.map((topic, index) => (
              <tr key={index}>
                <td>{topic.title}</td>
                <td>{topic.author}</td>
                <td>{topic.datePublished || 'N/A'}</td>
                <td>{topic.categories || 'N/A'}</td>
                <td>
                  <button onClick={() => setSelectedTopic(topic)}>View More</button>
                </td>
              </tr>
            ))}
            {loading && (
              <tr>
                <td colSpan="5">Loading more topics...</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination Controls */}
        <div className="pagination">
            <button 
            onClick={() => {
              const newPage = page - 1;
              setPage(newPage);
              fetchTopicsBatch(searchQuery, newPage);
            }}
            disabled={page === 1}
            >
            Previous
            </button>
            <span>
            Page {page} of {totalPages}
            </span>
            <button
            onClick={() => {
              const newPage = page + 1;
              setPage(newPage);
              fetchTopicsBatch(searchQuery, newPage);
            }}
            disabled={page === totalPages}
            >
            Next
            </button>
          </div>
      </div>

      <div className="browse-left">
        {/* Topic Details when clicked */}
        {selectedTopic && (
          <div className="topic-details">
            <h2>{selectedTopic.title}</h2>
            <p><strong>author:</strong> {selectedTopic.author}</p>
            <p><strong>Published Date:</strong> {selectedTopic.datePublished || 'N/A'}</p>
            <p><strong>Category:</strong> {selectedTopic.categories || 'N/A'}</p>
            <p><strong>Summary:</strong> {selectedTopic.summary}</p>
            <p><strong>Full Document:</strong> <a href={selectedTopic.documentUrl} target="_blank" rel="noopener noreferrer">Download PDF</a></p>
            <button onClick={() => setSelectedTopic(null)}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Browse;
