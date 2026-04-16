import axios from "../api/axios";
import CommentBox from "./CommentBox";

export default function PostCard({ post, refresh }) {
  // ✅ YAHAN ADD KARO
  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  // 🟢 Like / Unlike
  const likePost = async () => {
    try {
      await axios.post(`/api/post/like/${post._id}`);
      refresh();
    } catch (err) {
      console.log("Like Error:", err);
    }
  };

  // 🔴 Delete Post
  const deletePost = async () => {
    try {
      await axios.delete(`/api/post/${post._id}`);
      refresh();
    } catch (err) {
      console.log("Delete Error:", err);
    }
  };

  return (
    <div className="post">
      {/* 👤 Header */}
      <div className="user">
        <h3>User Post</h3>

        {/* ✅ CONTROL BUTTON */}
        {(role === "admin" || post.user === userId) && (
          <button onClick={deletePost}>❌</button>
        )}
      </div>

      {/* 🖼 Image */}
      {post?.image && (
        <div className="post-img-container">
          <img
            className="post-img"
            src={`${import.meta.env.VITE_API_URL}/uploads/${post.image}`}
            alt="post"
          />
        </div>
      )}
      {/* ❤️ Actions */}
      <div className="actions">
        <button onClick={likePost}>❤️ {(post?.likes || []).length}</button>
      </div>

      {/* 💬 Comments */}
      <CommentBox postId={post?._id} />
    </div>
  );
}
