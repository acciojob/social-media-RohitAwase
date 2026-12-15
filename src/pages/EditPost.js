import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditPost({ posts, editPost }) {
  const { postId } = useParams();
  const navigate = useNavigate();

  const post = posts.find((item) => String(item.id) === String(postId));

  const [title, setTitle] = useState(post?.title || "");
  const [content, setContent] = useState(post?.content || "");

  if (!post) {
    return <h2>Post not found</h2>;
  }

  const handleSave = (e) => {
    e.preventDefault();

    const updatedPost = {
      ...post,
      title: title.trim(),
      content: content.trim(),
    };

    editPost(updatedPost);

    navigate(`/posts/${post.id}`);
  };

  return (
    <form className="edit-form" onSubmit={handleSave}>
      <h2>Edit Post</h2>

      <input
        id="postTitle"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        id="postContent"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />

      <button type="submit">Save Changes</button>
    </form>
  );
}

export default EditPost;
