import axios from "axios";
import { useEffect, useState } from "react";
import "./styles/App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios.get("http://localhost:8080/api/users")
      .then(res => setUsers(res.data))
      .catch(() => setError("Failed to load users"));
  };

  const saveUser = () => {
    if (!name || !email) {
      setError("Name and Email are required");
      return;
    }

    axios.post("http://localhost:8080/api/users", { name, email })
      .then(res => {
        setUsers([...users, res.data]);
        setName("");
        setEmail("");
        setError("");
      });
  };

  const deleteUser = (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    axios.delete(`http://localhost:8080/api/users/${id}`)
      .then(() => setUsers(users.filter(u => u.id !== id)));
  };

  return (
    <div className="container">
      <div className="card">
        <h2>User Management</h2>

        {error && <p className="error">{error}</p>}

        <div className="form">
          <input
            value={name}
            placeholder="Enter Name"
            onChange={e => setName(e.target.value)}
          />
          <input
            value={email}
            placeholder="Enter Email"
            onChange={e => setEmail(e.target.value)}
          />
          <button onClick={saveUser}>Save User</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="4">No users found</td>
              </tr>
            ) : (
              users.map(u => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <button className="delete" onClick={() => deleteUser(u.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
