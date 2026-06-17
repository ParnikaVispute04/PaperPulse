// src/App.js
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import SignIn from './pages/SignIn';
import Dashboard from './pages/Dashboard';
import DashPapers from './components/DashPapers';
import Projects from './pages/Projects';
import SignUp from './pages/SignUp';
import Header from './components/Header';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import OnlyAdminPrivateRoute from './components/OnlyAdminPrivateRoute';
import CreatePost from './pages/CreatePost';
import UpdatePost from './pages/UpdatePost';
import PostPage from './pages/PostPage';
import ScrollToTop from './components/ScrollToTop';
import Search from './pages/Search';
import ReviewPapers from './pages/ReviewPapers';
import SubmitPaper from './pages/SubmitPaper';
import SubmittedPapers from './pages/SubmittedPapers';


import { AuthProvider } from './assets/AuthContext';  // Import the AuthProvider

export default function App() {
  return (
    <AuthProvider>  {/* Wrap the entire app in AuthProvider */}
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/sign-in' element={<SignIn />} />
          <Route path='/sign-up' element={<SignUp />} />
          <Route path='/search' element={<Search />} />
          
          {/* Protected Routes */}
          <Route element={<PrivateRoute />}>
            <Route path='/dashboard' element={<Dashboard />} />
          </Route>
          
          {/* Admin Protected Routes */}
          <Route element={<OnlyAdminPrivateRoute />}>
            <Route path='/create-post' element={<CreatePost />} />
            <Route path='/update-post/:postId' element={<UpdatePost />} />
          </Route>

          <Route path='/projects' element={<Projects />} />
          <Route path='/post/:postSlug' element={<PostPage />} />

           {/* Route for DashPapers page */}
        <Route path="/dashboard/papers" element={<DashPapers />} />
        {/* Route for ReviewPapers page */}
        <Route path="/dashboard/review" element={<ReviewPapers />} />
        {/* Route for SubmitPaper page */}
        <Route path="/dashboard/submit" element={<SubmitPaper />} />
        <Route path="/dashboard/submitted" element={<SubmittedPapers />} />
        
        </Routes>

        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}
