import React, { useState } from "react";

function PostForm({ users, addPost }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !author || !content.trim()) {
      return;
    }

    addPost({
      title,
      userId: Number(author),
      content,
    });

    setTitle("");
    setAuthor("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <h2>Create Post</h2>

      <input
        id="postTitle"
        type="text"
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <select
        id="postAuthor"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      >
        <option value="">Select Author</option>

        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>

      <textarea
        id="postContent"
        placeholder="Write something..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />

      <button type="submit">Add Post</button>
    </form>
  );
}

export default PostForm;
