import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: "", username: "", age: "" });
  const [editId, setEditId] = useState(null);

  const API_URL = `${import.meta.env.VITE_API_URL}${
    import.meta.env.VITE_API_KEY
  }/user`;

  // Get user data
  const getUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      console.log(res.data);
      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // handle create dan edit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      getUsers();
    } catch (error) {
      console.error(error);
    }
  };

  // handle edit
  const handleEdit = (user) => {
    setEditId(user._id);
    setFormData({
      name: user.name,
      username: user.username,
      age: user.age,
    });
  };

  // handle delete
  const handleDelete = async (_id) => {
    try {
      await axios.delete(`${API_URL}/${_id}`);
      getUsers();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <form>
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <br />
        <input
          type="text"
          placeholder="Username"
          value={formData.username}
          onChange={(e) =>
            setFormData({ ...formData, username: e.target.value })
          }
        />
        <br />
        <input
          type="text"
          placeholder="Age"
          value={formData.age}
          onChange={(e) => setFormData({ ...formData, age: e.target.value })}
        />
        <br />
        <button onClick={handleSubmit}>Create</button>
      </form>
      <br />
      <ul>
        {users.map((user) => (
          <li key={user._id}>
            <h4>{user.name}</h4>
            <p>{user.username}</p>
            <p>{user.age}</p>
            <button onClick={() => handleEdit(user)}>Edit</button>
            <button onClick={() => handleDelete(user._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
