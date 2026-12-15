import React from "react";
import { Link } from "react-router-dom";

function PostCard({ post, users, addReaction }) {
  const author = users.find((user) => Number(user.id) === Number(post.userId));

  const reactions = ["👍", "❤️", "🚀", "😂", "🔥"];

  const counts = post.reactions || [0, 0, 0, 0, 0];

  return (
    <article className="post">
      <h3>{post.title}</h3>

      <p>{post.content}</p>

      <p>Author: {author?.name || "Unknown"}</p>

      <div className="reactions">
        {reactions.map((reaction, index) => (
          <button
            type="button"
            key={index}
            onClick={() => addReaction(post.id, index)}
          >
            {reaction} {counts[index]}
          </button>
        ))}
      </div>

      <Link className="button" to={`/posts/${post.id}`}>
        View Post
      </Link>
    </article>
  );
}

export default PostCard;
