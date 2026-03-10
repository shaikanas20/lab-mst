import { useState, useEffect } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchUsers = () => {
    setLoading(true);
    setError(null);
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error fetching users:", err);
        setError("Failed to fetch users");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const getInitials = (name) =>
    name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (error) {
    return (
      <div className="error">
        <p>{error}</p>
        <button onClick={fetchUsers}>Retry</button>
      </div>
    );
  }

  return (
    <>
      <div className="app-header">
        <h1>Users List</h1>
        <p>Fetched {users.length} users from API</p>
      </div>

      <input
        type="text"
        className="search-box"
        placeholder="Search by name or email..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <ul className="user-list">
        {filteredUsers.map((user) => (
          <li key={user.id} className="user-card">
            <div className="user-avatar">{getInitials(user.name)}</div>
            <div className="user-info">
              <h3>{user.name}</h3>
              <div className="username">@{user.username}</div>
              <div className="user-details">
                <span>📧 {user.email}</span>
                <span>📞 {user.phone}</span>
                <span>🏢 {user.company.name}</span>
                <span>🌐 {user.website}</span>
                <span>📍 {user.address.city}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {filteredUsers.length === 0 && (
        <p style={{ textAlign: "center", color: "#888", marginTop: "20px" }}>
          No users found for "{searchTerm}"
        </p>
      )}
    </>
  );
}

export default Users;
