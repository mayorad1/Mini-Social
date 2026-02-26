import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const { user, token } = useSelector((state) => state.auth);
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");

  const fetchPosts = async () => {
    if (!token) return;
    try {
      const res = await fetch(
        "http://localhost:1337/api/posts?_sort=createdAt:desc&populate=user",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();
      setPosts(data.data || []);
    } catch (err) {
      console.error("Failed to load posts", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [token]);

  const createPost = async () => {
    if (!text.trim()) return;
    try {
      await fetch("http://localhost:1337/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          data: { text, user: user.id },
        }),
      });
      setText("");
      fetchPosts(); // refresh without full reload
    } catch (err) {
      console.error("Post failed", err);
    }
  };

  const deletePost = async (postId) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await fetch(`http://localhost:1337/api/posts/${postId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPosts();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  // Like toggle (simplified - assumes 'likes' field is number, 'likedBy' relation/array)
  // Adjust if your Strapi has 'like' (number) + 'users_likes' (relation)
  const toggleLike = async (post) => {
    // ... implement +1/-1 to likes, add/remove user id from array
    // Then PUT to /api/posts/${post.id}
    // fetchPosts() after
  };

  if (!token) {
    return <h2>Welcome to My Social Network! Log in or register to post 🚀</h2>;
  }

  return (
    <div>
      <h2>Home</h2>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What's on your mind?"
      />
      <button onClick={createPost}>Post</button>

      {posts.map((post) => (
        <div key={post.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <Link to={`/user/${post.attributes.user?.data?.id}`}>
            {post.attributes.user?.data?.attributes?.username || "Anonymous"}
          </Link>
          <p>{post.attributes.text}</p>
          {/* Likes: {post.attributes.likes || 0} */}
          {/* <button onClick={() => toggleLike(post)}>Like/Unlike</button> */}
          {post.attributes.user?.data?.id === user.id && (
            <button onClick={() => deletePost(post.id)}>Delete</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Home;