import React from "react";
import { useParams, Link } from "react-router-dom";

function PostDetails({ posts, users, addReaction }) {
  const { postId } = useParams();

  const post = posts.find((item) => String(item.id) === String(postId));

  if (!post) {
    return <h2>Post not found</h2>;
  }

  const author = users.find((user) => Number(user.id) === Number(post.userId));

  const reactions = ["👍", "❤️", "🚀", "😂", "🔥"];

  return (
    <article className="post">
      <h2>{post.title}</h2>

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

      <Link className="button" to={`/posts/${post.id}/edit`}>
        Edit
      </Link>
    </article>
  );
}

export default PostDetails;
