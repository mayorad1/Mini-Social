// ... useState for username, description
useEffect(() => {
  if (token) {
    fetch("http://localhost:1337/api/users/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setUsername(data.username);
        setDescription(data.description || "");
      });
  }
}, [token]);

const updateProfile = async () => {
  await fetch(`http://localhost:1337/api/users/${user.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ username, description }),
  });
  // Optional: dispatch update user if you want Redux to reflect changes
};