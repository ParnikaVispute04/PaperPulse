import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

export default function SubmittedPapers() {
  const { currentUser } = useSelector((state) => state.user);
  const [submittedPapers, setSubmittedPapers] = useState([]);

  useEffect(() => {
    const fetchSubmittedPapers = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/papers/submitted?userId=${currentUser._id}`);
        const data = await response.json();

        if (response.ok) {
          setSubmittedPapers(data.papers);
        } else {
          alert('Failed to fetch submitted papers.');
        }
      } catch (error) {
        console.error('Error fetching submitted papers:', error);
      }
    };

    fetchSubmittedPapers();
  }, [currentUser._id]);

  return (
    <div className='max-w-6xl mx-auto p-3 flex flex-col gap-8 py-7'>
      {submittedPapers && submittedPapers.length > 0 && (
        <div className='flex flex-col gap-6'>
          <h2 className='text-2xl font-semibold text-center'>Recent Papers</h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {submittedPapers.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
          <Link
            to={'/search'}
            className='text-lg text-teal-500 hover:underline text-center'
          >
            View all posts
          </Link>
        </div>
      )}
    </div>
  );
}
