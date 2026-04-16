import { useState } from "react";
import axios from "../api/axios";

export default function UploadPost({ refresh }) {
  const [file, setFile] = useState(null);

  const uploadPost = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      await axios.post("/api/post/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      setFile(null);
      refresh();
    } catch (err) {
      console.log("Upload Error:", err);
    }
  };

  return (
    <div className="upload-box">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={uploadPost}>Upload</button>
    </div>
  );
}