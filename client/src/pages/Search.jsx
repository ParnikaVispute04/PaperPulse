import { Button, Select, TextInput } from 'flowbite-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PostCard from '../components/PostCard'; // Assuming PostCard is used to display each paper's info

export default function Browse() {
  const [sidebarData, setSidebarData] = useState({
    searchTerm: '',
    sort: 'desc',
    category: 'uncategorized',
  });
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [offset, setOffset] = useState(0);
  const limit = 10; // Number of papers to fetch per page

  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem("token"); // Assume user token is stored in local storage after login

  // Handle sidebar filter changes (search term, sort, category)
  const handleChange = (e) => {
    if (e.target.id === 'searchTerm') {
      setSidebarData({ ...sidebarData, searchTerm: e.target.value });
    }
    if (e.target.id === 'sort') {
      const order = e.target.value || 'desc';
      setSidebarData({ ...sidebarData, sort: order });
    }
    if (e.target.id === 'category') {
      const category = e.target.value || 'uncategorized';
      setSidebarData({ ...sidebarData, category });
    }
  };

  // Fetch papers from PaperPulse API based on search parameters and pagination
const fetchPapers = async (query) => {
  setLoading(true);

  try {
    const res = await fetch(
      `/api/papers/search?query=${query.searchTerm}`
    );

    if (!res.ok) {
      console.error("Failed:", res.status);
      setLoading(false);
      return;
    }

    const fetchedPapers = await res.json();

    setPapers(fetchedPapers);

    setLoading(false);

  } catch (error) {
    console.error("Fetch error:", error);
    setLoading(false);
  }
};

  // Handle submit, navigate to new query
  const handleSubmit = (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams(location.search);
    urlParams.set('searchTerm', sidebarData.searchTerm);
    urlParams.set('sort', sidebarData.sort);
    urlParams.set('category', sidebarData.category);
    const searchQuery = urlParams.toString();
    navigate(`/browse?${searchQuery}`);
  };

  // Handle 'Show More' logic (pagination)
  const handleShowMore = async () => {
    const newOffset = offset + limit;
    setOffset(newOffset);
    fetchPapers(sidebarData, newOffset);
  };

  // Update papers whenever the search parameters change
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchTermFromUrl = urlParams.get('searchTerm');
    const sortFromUrl = urlParams.get('sort');
    const categoryFromUrl = urlParams.get('category');
    if (searchTermFromUrl || sortFromUrl || categoryFromUrl) {
      setSidebarData({
        ...sidebarData,
        searchTerm: searchTermFromUrl,
        sort: sortFromUrl,
        category: categoryFromUrl,
      });
    }

    // Fetch papers with the current filters
    fetchPapers(sidebarData, offset);
  }, [location.search, sidebarData, offset]);

  return (
    <div className="flex flex-col md:flex-row">
      {/* Sidebar Filters */}
      <div className="p-7 border-b md:border-r md:min-h-screen border-gray-500">
        <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
          <div className="flex items-center gap-2">
            <label className="whitespace-nowrap font-semibold">Search Term:</label>
            <TextInput
              placeholder="Search..."
              id="searchTerm"
              type="text"
              value={sidebarData.searchTerm}
              onChange={handleChange}
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="font-semibold">Sort:</label>
            <Select onChange={handleChange} value={sidebarData.sort} id="sort">
              <option value="desc">Latest</option>
              <option value="asc">Oldest</option>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <label className="font-semibold">Category:</label>
            <Select onChange={handleChange} value={sidebarData.category} id="category">
              <option value="uncategorized">Uncategorized</option>
              <option value="cs">Computer Science</option>
              <option value="math">Mathematics</option>
              <option value="physics">Physics</option>
            </Select>
          </div>
          <Button type="submit" outline gradientDuoTone="purpleToPink">
            Apply Filters
          </Button>
        </form>
      </div>

      {/* Paper Results Section */}
      <div className="w-full">
        <h1 className="text-3xl font-semibold sm:border-b border-gray-500 p-3 mt-5">
          Research Topics:
        </h1>
        <div className="p-7 flex flex-wrap gap-4">
          {/* Loading and No Results Message */}
          {!loading && papers.length === 0 && (
            <p className="text-xl text-gray-500">No papers found.</p>
          )}
          {loading && <p className="text-xl text-gray-500">Loading...</p>}

          {/* Displaying each paper */}
          {!loading &&
            papers &&
            papers.map((paper, index) => (
              <PostCard key={index} post={paper} />
            ))}

          {/* Show More Button */}
          {showMore && (
            <button
              onClick={handleShowMore}
              className="text-teal-500 text-lg hover:underline p-7 w-full"
            >
              Show More
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
