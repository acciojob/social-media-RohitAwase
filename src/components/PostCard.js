import React from "react";
import { Link } from "react-router-dom";

function PostCard({ post, users, addReaction }) {
  const author = users.find((user) => user.id === Number(post.userId));

  const reactions = ["👍", "❤️", "🚀", "😂", "🔥"];

  return (
    <article className="post">
      <h3>{post.title}</h3>

      <p>{post.content}</p>

      <p>Author: {author?.name}</p>

      <div className="reactions">
        {reactions.map((reaction, index) => (
          <button
            type="button"
            key={index}
            onClick={() => addReaction(post.id, index)}
          >
            {reaction} {post.reactions[index]}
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
