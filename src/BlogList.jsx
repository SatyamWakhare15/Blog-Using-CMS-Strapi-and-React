import { useEffect, useState } from "react";
import axios from "axios";
import "./Blog.css"; // <-- import CSS

function BlogList() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:1337/api/blogs?populate=*")
      .then((response) => {
        console.log("API Response:", response.data);
        // For your API – data fields are DIRECT, not inside attributes
        setBlogs(response.data.data);
      })
      .catch((error) => console.log("API Error:", error));
  }, []);

  return (
    <div className="blog-container">
      {blogs.length === 0 && <p>No blogs found</p>}

      {blogs.map((blog) => {
        const b = blog;

        const img = b.image?.url
          ? "http://localhost:1337" + b.image.url
          : null;

        const videoObj = Array.isArray(b.video) ? b.video[0] : null;
        const vid = videoObj?.url
          ? "http://localhost:1337" + videoObj.url
          : null;

        return (
          <div key={b.id} className="blog-card">
            <h2 className="blog-title">{b.title}</h2>
            <p className="blog-text">{b.paragraph}</p>

            {img && <img src={img} className="blog-image" alt="blog" />}

            {vid && (
    <div className="blog-video-wrapper">
    <video className="blog-video" controls>
      <source src={vid} type="video/mp4" />
    </video>
  </div>
)}

          </div>
        );
      })}
    </div>
  );
}

export default BlogList;
