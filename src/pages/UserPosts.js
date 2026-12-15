import React from "react";
import { useParams, Link } from "react-router-dom";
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
      
      <ul className="users-list">
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>

      {userPosts.length === 0 ? (
        <p>No posts available for this user.</p>
      ) : (
        userPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            users={users}
            addReaction={addReaction}
          />
        ))
      )}

      <Link to="/users">Back to Users</Link>
    </section>
  );
}

export default UserPosts;
