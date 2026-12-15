import React from "react";
import { useParams, Link } from "react-router-dom";

function PostDetails({ posts, users, addReaction }) {
  const { postId } = useParams();

  const post = posts.find((post) => post.id === Number(postId));

  const author = users.find((user) => user.id === post?.userId);

  if (!post) {
    return <h2>Post not found</h2>;
  }

  return (
    <article className="post">
      <h2>{post.title}</h2>

      <p>{post.content}</p>

      <p>Author: {author?.name}</p>

      <div className="reactions">
        {["👍", "❤️", "🚀", "😂", "🔥"].map((reaction, index) => (
          <button key={index} onClick={() => addReaction(post.id, index)}>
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
