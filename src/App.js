import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Users from "./pages/Users";
import UserPosts from "./pages/UserPosts";
import Notifications from "./pages/Notifications";
import PostDetails from "./pages/PostDetails";
import EditPost from "./pages/EditPost";

const initialUsers = [
  { id: 1, name: "Alex" },
  { id: 2, name: "Sarah" },
  { id: 3, name: "John" },
];

const initialPosts = [
  {
    id: 1,
    title: "Welcome to GenZ",
    content: "Welcome everyone to our social media platform!",
    userId: 1,
    reactions: [0, 0, 0, 0, 0],
  },
  {
    id: 2,
    title: "Learning React",
    content: "React makes building user interfaces easier.",
    userId: 2,
    reactions: [0, 0, 0, 0, 0],
  },
  {
    id: 3,
    title: "JavaScript Tips",
    content: "Practice JavaScript every day!",
    userId: 3,
    reactions: [0, 0, 0, 0, 0],
  },
  {
    id: 4,
    title: "My New Project",
    content: "Building something exciting with React.",
    userId: 3,
    reactions: [0, 0, 0, 0, 0],
  },
];

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [notifications, setNotifications] = useState([]);

  const addPost = (post) => {
    const newPost = {
      ...post,
      id: Date.now(),
      reactions: [0, 0, 0, 0, 0],
    };

    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  const editPost = (updatedPost) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === updatedPost.id ? { ...post, ...updatedPost } : post,
      ),
    );
  };

  const addReaction = (postId, reactionIndex) => {
    if (reactionIndex === 4) return;

    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const updatedReactions = [...post.reactions];

          updatedReactions[reactionIndex] += 1;

          return {
            ...post,
            reactions: updatedReactions,
          };
        }

        return post;
      }),
    );
  };

  const refreshNotifications = () => {
    setNotifications([
      { id: 1, message: "Alex liked your post." },
      { id: 2, message: "Sarah commented on a post." },
      { id: 3, message: "John published a new post." },
    ]);
  };

  return (
    <BrowserRouter>
      <div className="App">
        <h1>GenZ</h1>

        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                posts={posts}
                users={initialUsers}
                addPost={addPost}
                addReaction={addReaction}
              />
            }
          />

          <Route path="/users" element={<Users users={initialUsers} />} />

          <Route
            path="/users/:userId"
            element={
              <UserPosts
                users={initialUsers}
                posts={posts}
                addReaction={addReaction}
              />
            }
          />

          <Route
            path="/notifications"
            element={
              <Notifications
                notifications={notifications}
                refreshNotifications={refreshNotifications}
              />
            }
          />

          <Route
            path="/posts/:postId"
            element={
              <PostDetails
                posts={posts}
                users={initialUsers}
                addReaction={addReaction}
              />
            }
          />

          <Route
            path="/posts/:postId/edit"
            element={<EditPost posts={posts} editPost={editPost} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
