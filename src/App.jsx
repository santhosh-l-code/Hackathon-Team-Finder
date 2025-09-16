import { BrowserRouter as Router, Routes, Route } from "react-router-dom";



import Navbar from "./component/Navbar";
import Login from "./pages/Login";
import AllPosts from "./component/AllPosts";
import PostHackathon from "./component/PostHackathon";
import SignUp from "./pages/SignUp"

function App() {
  return (
    <Router>
      <Navbar />  {/* Now Navbar has access to useNavigate */}
      <Routes>
        <Route path="/" element={<AllPosts />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/all-posts" element={<AllPosts />} />
        {/* <Route path="/my-posts" element={<MyPosts />} /> */}
        <Route path="/post-hackathon" element={<PostHackathon />} />
      </Routes>
    </Router>
  );
}

export default App;
