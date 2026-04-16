import { useState, useEffect } from "react";
import axios from "../api/axios";

export default function CommentBox({ postId }) {
  const [text, setText] = useState("");
  const [comments, setComments] = useState([]);
  const [editId, setEditId] = useState(null);

  // 🟢 FETCH COMMENTS (🔥 MOST IMPORTANT)
  const fetchComments = async () => {
    try {
      const res = await axios.get(`/api/comments/${postId}`);
      setComments(res.data);
    } catch (err) {
      console.log("Fetch Error:", err);
    }
  };

  // 🔥 page load + refresh
  useEffect(() => {
    fetchComments();
  }, [postId]);

  // 🟢 Add Comment
  const addComment = async () => {
    if (!text) return;

    try {
      await axios.post(`/api/comments/${postId}`, { text });
      fetchComments(); // 🔥 DB sync
      setText("");
    } catch (err) {
      console.log("Add Comment Error:", err);
    }
  };

  // 🔴 Delete Comment
  const deleteComment = async (id) => {
    try {
      await axios.delete(`/api/comments/${id}`);
      fetchComments(); // 🔥 DB sync
    } catch (err) {
      console.log("Delete Error:", err);
    }
  };

  // 🟡 Edit Comment
  const editComment = async () => {
    if (!text) return;

    try {
      await axios.put(`/api/comments/${editId}`, { text });
      fetchComments(); // 🔥 DB sync
      setEditId(null);
      setText("");
    } catch (err) {
      console.log("Edit Error:", err);
    }
  };

 return (
  <div className="comment-box">

    {/* Input Section */}
    <div className="comment-input-wrapper">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a comment..."
      />

      <button onClick={editId ? editComment : addComment}>
        {editId ? "Update" : "Post"}
      </button>
    </div>

    {/* Comments List */}
    <div className="comments-list">
      {(comments || []).map((c, index) => (
        <div key={c?._id || index} className="single-comment">

          <p className="comment-text">{c?.text}</p>

          <div className="comment-actions">
            <button onClick={() => deleteComment(c?._id)}>🗑</button>

            <button
              onClick={() => {
                setEditId(c?._id);
                setText(c?.text);
              }}
            >
              ✏️
            </button>
          </div>

        </div>
      ))}
    </div>

  </div>
);
}
