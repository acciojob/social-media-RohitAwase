import React from "react";
import { useParams } from "react-router-dom";
import PostCard from "../components/PostCard";

function UserPosts({ users, posts, addReaction }) {
  const { userId } = useParams();

  const user = users.find((user) => user.id === Number(userId));

  const userPosts = posts.filter((post) => post.userId === Number(userId));

  if (!user) {
    return <h2>User not found</h2>;
  }

  return (
    <section>
      <h2>{user.name}'s Posts</h2>

      {userPosts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          users={users}
          addReaction={addReaction}
        />
      ))}
    </section>
  );
}

export default UserPosts;
