import { useEffect, useState } from "react";
import axios from "../api/axios";
import PostCard from "../components/PostCard";
import UploadPost from "../components/UploadPost";

export default function Home() {
  const [posts, setPosts] = useState([]);

  // 🟢 Fetch Posts
  const fetchPosts = async () => {
    try {
      const res = await axios.get("/api/post");
      setPosts(res.data);
    } catch (err) {
      console.log("Fetch Post Error:", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // 🔴 Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    window.location.href = "/login";
  };

  return (
    <div className="container">
      {/* Logout Button */}
      <button onClick={logout} className="logout-btn">
        Logout
      </button>

      {/* Role Show */}
      <p
        style={{
          marginBottom: "10px",
          fontWeight: "bold",
          color: localStorage.getItem("role") === "admin" ? "red" : "green",
        }}
      >
        Logged in as: {localStorage.getItem("role")}
      </p>

      {/* 🔥 Upload Section */}
      <div className="post" style={{ padding: "15px" }}>
        <h3>Upload New Post 📸</h3>

        {/* 👉 NEW FILE UPLOAD COMPONENT */}
        <UploadPost refresh={fetchPosts} />
      </div>

      {/* 🖼 Posts List */}
      {posts.map((post, index) => (
        <PostCard key={post?._id || index} post={post} refresh={fetchPosts} />
      ))}
    </div>
  );
}
