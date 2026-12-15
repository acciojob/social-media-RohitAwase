import React from "react";
import PostForm from "../components/PostForm";
import PostCard from "../components/PostCard";

function Home({ posts, users, addPost, addReaction }) {
  return (
    <>
      <PostForm users={users} addPost={addPost} />

      <section className="posts-list">
        <h2>Recent Posts</h2>

        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            users={users}
            addReaction={addReaction}
          />
        ))}
      </section>
    </>
  );
}

export default Home;
