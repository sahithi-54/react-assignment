import { useEffect, useState } from "react";


export default function UsersPost({ user, onBack }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  if (!user) {
    return (
      <div>
        <button onClick={onBack} style={{ marginBottom: 20 }}>
          ← Back to Users
        </button>
        <p>No user selected.</p>
      </div>
    );
  }
 
  useEffect(() => {
    async function fetchPosts() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${user.id}`
        );
        if (!res.ok) throw new Error("Failed to load posts");

        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, [user.id]);

  return (
    <div>
      <button onClick={onBack} style={{ marginBottom: 20 }}>
        ← Back to Users
      </button>

      <h2>Posts by {user.name}</h2>

      {loading && <p>Loading posts…</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <ul style={{ padding: 0, listStyle: "none" }}>
          {posts.map((post) => (
            <li
              key={post.id}
              style={{
                padding: "10px",
                marginBottom: "8px",
                border: "1px solid #ddd",
                borderRadius: "5px"
              }}
            >
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
