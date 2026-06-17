import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

export default function UserPaper() {
  const { currentUser } = useSelector((state) => state.user);
  const [papers, setPapers] = useState([]);

  useEffect(() => {
    // Fetch papers along with their versions
    const fetchPapers = async () => {
      try {
        const res = await fetch('/api/papers/user-papers', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setPapers(data);
        } else {
          console.log('Failed to fetch papers');
        }
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchPapers();
  }, [currentUser]);

  return (
    <div className="paper-container">
      {papers.length > 0 ? (
        papers.map((paper) => (
          <div key={paper.slug} className="paper-item">
            <h2>{paper.title}</h2>
            <p><strong>author:</strong> {paper.author.join(', ')}</p>
            <p><strong>Abstract:</strong> {paper.abstract}</p>

            <div className="version-history">
              <h3>Version History</h3>
              {paper.versions.length > 0 ? (
                <ul>
                  {paper.versions.map((version) => (
                    <li key={version.versionNumber}>
                      <strong>Version {version.versionNumber}</strong>
                      <br />
                      Uploaded by: {version.uploadedBy ? version.uploadedBy.username : 'Unknown'}
                      <br />
                      <a href={`/${version.filePath}`} download>Download</a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No versions available.</p>
              )}
            </div>
          </div>
        ))
      ) : (
        <p>No papers found.</p>
      )}
    </div>
  );
}
