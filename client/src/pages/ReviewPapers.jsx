import { useEffect, useState } from 'react';

export default function ReviewPapers() {
  const [papers, setPapers] = useState([]);  // Holds papers fetched from the API
  const [loading, setLoading] = useState(true); // State for loading indicator
  const [error, setError] = useState(null); // State for error handling

  useEffect(() => {
    // Fetch papers on component mount
    const fetchPapers = async () => {
      try {
        // Make API call to get papers for review
        const response = await fetch('/api/papers/review');
        
        // Handle failed responses
        if (!response.ok) {
          throw new Error('Failed to fetch papers');
        }

        // Parse JSON response
        const data = await response.json();
        console.log(data); // Log the fetched data to check the structure
        
        // Check if the response contains papers and update state
        if (data && data.papers) {
          setPapers(data.papers);
        } else {
          setError('No papers found');
        }
      } catch (err) {
        // Handle any errors during fetch
        setError(err.message);
      } finally {
        setLoading(false); // Stop loading state
      }
    };

    // Call the function to fetch papers
    fetchPapers();
  }, []); // Empty dependency array ensures this runs only once when component mounts

  const handleUpload = async (paperId, file) => {
    const formData = new FormData();
    formData.append('document', file);

    try {
      // Make API call to upload the edited document
      const response = await fetch(`http://localhost:3000/api/papers/upload-edited/${paperId}`, {
        method: 'POST',
        body: formData,
      });

      // Handle success or failure of the upload
      if (response.ok) {
        alert('Edited document uploaded successfully');
      } else {
        alert('Failed to upload edited document');
      }
    } catch (error) {
      // Log any errors during upload
      console.error('Error uploading edited document:', error);
    }
  };

  // If the data is still loading, show a loading message
  if (loading) return <h2>Loading papers...</h2>;

  // If there is an error, display the error message
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white text-center">Review Papers</h1>

      {/* Render the papers if available */}
      {papers.length > 0 ? (
        papers.map((paper) => (
          <div key={paper._id} className="paper-item p-4 border rounded-lg shadow-md mb-4">
            <h2 className="text-xl font-semibold">{paper.title}</h2>
            <p className="mt-2 text-gray-600">author: {paper.author.join(', ')}</p>
            <p className="mt-2">{paper.abstract}</p>

            {/* Input for uploading an edited document */}
            <div className="mt-4">
              <label htmlFor={`file-upload-${paper._id}`} className="block text-gray-700">
                Upload Edited Document
              </label>
              <input
                type="file"
                id={`file-upload-${paper._id}`}
                className="mt-2"
                onChange={(e) => handleUpload(paper._id, e.target.files[0])}
              />
            </div>
          </div>
        ))
      ) : (
        // If no papers are available, display this message
        <p className="text-gray-500">No papers available for review.</p>
      )}
    </div>
  );
}
