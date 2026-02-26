import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function UserProfile() {
  const { id } = useParams();
  const { token } = useSelector((state) => state.auth);
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:1337/api/users/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setUser(data));

    fetch(`http://localhost:1337/api/posts?filters[user][id][$eq]=${id}&populate=user`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setPosts(data.data));
  }, [id]);

  return (
    <div>
      <h2>{user?.username}</h2>
      {posts.map((post) => (
        <p key={post.id}>{post.attributes.text}</p>
      ))}
    </div>
  );
}

export default UserProfile;