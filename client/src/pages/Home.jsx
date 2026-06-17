import { Link } from 'react-router-dom';
import CallToAction from '../components/CallToAction';
import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import './home.css';



export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch('http://localhost:3000/api/post/getPosts'); // Update to match the correct backend route
      const data = await res.json();
      setPosts(data.posts);
    };
    fetchPosts();
  }, []);
  

  return (
    <div>
      <div className='flex flex-col gap-6 p-28 px-3 max-w-6xl mx-auto '>
        <h1 className='text-3xl font-bold lg:text-6xl'>Welcome to PaperPulse</h1>
        <p className='text-gray-500 text-xs sm:text-sm'>
          Here you'll find research papers, e-prints, and journal papers on topics of your choice at the tip of your finger.
        </p>
        </div>




        <div class="home-intro">
          <p>
              PaperPulse is your all-in-one platform for efficient research paper management, designed to streamline your workflow and foster collaboration. Whether you’re a student, researcher, or academic professional, PaperPulse offers a comprehensive suite of tools to help you:
          </p>
          <ul class="features-list">
              <li><strong>Organize and Manage:</strong> Easily store, access, and manage your research documents in one secure platform.</li>
              <li><strong>Collaborate and Network:</strong> Connect with researchers and academics worldwide to discuss ideas and work together on groundbreaking projects.</li>
              <li><strong>Validate and Enhance:</strong> Ensure citation accuracy, detect plagiarism, and access the latest papers from trusted sources like PubMed and IEEE.</li>
              <li><strong>Explore Research Topics:</strong> Dive into new areas of study, browse the latest publications, and stay ahead in your field with our powerful search capabilities.</li>
          </ul>
          <p>Join the PaperPulse community today and take the next step in your research journey. Make research accessible, manageable, and enjoyable!</p>
          <button class="get-started-btn">Get Started with PaperPulse</button>
        </div>

      
      <div className='max-w-6xl mx-auto p-3 flex flex-col gap-8 py-7'>
        {posts && posts.length > 0 && (
          <div className='flex flex-col gap-6'>
            <h2 className='text-2xl font-semibold text-center'>Recent Papers</h2>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
              {posts.map((post) => (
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
    </div>
  );
}
