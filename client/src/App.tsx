
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./pages/homePage";
import PostPage from "./pages/postPage";
import CreatePostPage from "./pages/createPostPage";
import Registration from "./pages/registration";
import Login from "./pages/login";
import LikedPosts from "./pages/likedPosts";
import UserProfile from "./pages/userProfile";
import ChatPage from "./pages/chatPage";

function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />}></Route>
          <Route path="/posts/:id" element={<PostPage />} ></Route>
          <Route path="/create-post" element={<CreatePostPage />} ></Route>
          <Route path="/registration" element={<Registration />} ></Route>
          <Route path="/login" element={<Login />} ></Route>
          <Route path="/likedPosts" element={<LikedPosts />} ></Route>
          <Route path="/userProfile" element={<UserProfile />} ></Route>
          <Route path="/chatBlock" element={<ChatPage />} ></Route>
        </Routes>
      </BrowserRouter>
  );
}

export default App;
