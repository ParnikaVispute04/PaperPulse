import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';  
import './pap.css';
import { HiOutlineDocumentText, HiOutlinePencil, HiOutlineClipboardList } from 'react-icons/hi';
import { Link } from 'react-router-dom'; // Added import for Link

export default function DashPapers() {
  const { currentUser } = useSelector((state) => state.user);
  const [submittedPapers, setSubmittedPapers] = useState([]);
  const [newPapers, setNewPapers] = useState([]);
  const [revisedPapers, setRevisedPapers] = useState([]);
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    const fetchPapers = async () => {
      try {
        const userId = currentUser?._id; // Safely accessing currentUser's _id

        if (!userId) {
          console.log('User not logged in');
          return;
        }

        // Fetch papers using Promise.all for parallel requests
        const responses = await Promise.all([
          fetch(`http://localhost:3000/api/papers/user-papers/submitted?userId=${userId}`),
          fetch(`http://localhost:3000/api/papers/user-papers/new?userId=${userId}`),
          fetch(`http://localhost:3000/api/papers/user-papers/revised?userId=${userId}`)
        ]);

        // Check for successful responses and update state
        const data = await Promise.all(responses.map((res) => res.json()));

        if (responses[0].ok) setSubmittedPapers(data[0].papers);
        if (responses[1].ok) setNewPapers(data[1].papers);
        if (responses[2].ok) setRevisedPapers(data[2].papers);

      } catch (error) {
        console.error('Error fetching papers:', error.message);
      }
    };

    if (currentUser?._id) fetchPapers(); // Fetch papers only if the user is logged in
  }, [currentUser?._id]);

  return (
    <div className="p-6 flex flex-col items-center space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white text-center">Welcome to your Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
        {/* Use buttons to handle navigation */}
        <PaperSection 
          title="Submitted Papers" 
          icon={HiOutlineDocumentText} 
          papers={submittedPapers} 
          onClick={() => navigate('/dashboard/submitted')} // Navigate on click
        />
        <PaperSection 
          title="New Papers" 
          icon={HiOutlineClipboardList} 
          papers={newPapers} 
          onClick={() => navigate('/dashboard/submit')}
        />
        <PaperSection 
          title="Revise Old Papers" 
          icon={HiOutlinePencil} 
          papers={revisedPapers} 
          onClick={() => navigate('/dashboard/review')}
        />
      </div>
    </div>
  );
}

function PaperSection({ title, icon: Icon, papers, onClick }) {
  return (
    <button 
      onClick={onClick} 
      className="button-container flex flex-col items-center justify-center text-center p-4 rounded-lg border border-gray-300 hover:shadow-lg"
    >
      <div className="flex items-center space-x-4 justify-center">
        <Icon className="h-8 w-8 text-teal-500" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h2>
      </div>
      <ul className="mt-4 space-y-3">
        {papers.length > 0 ? (
          papers.map((paper) => (
            <li key={paper._id} className="flex justify-center items-center">
              <Link to={`/paper/${paper._id}`} className="text-teal-500 hover:underline">
                {paper.title}
              </Link>
            </li>
          ))
        ) : (
          <p className="text-gray-500"></p>
        )}
      </ul>
    </button>
  );
}
