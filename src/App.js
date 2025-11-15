import React, { useState, useEffect } from "react";

function App() {
  const [admins, setAdmins] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    department: ""
  });

  // Fetch all admins on load
  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = () => {
    fetch("http://localhost:3030/admin/getAll")
      .then(res => res.json())
      .then(data => setAdmins(data))
      .catch(err => console.error("Error fetching admins:", err));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddAdmin = () => {
    // Add default values if fields are empty
    const payload = {
      name: form.name.trim() || "No Name",
      email: form.email.trim(),
      password: form.password.trim(),
      role: form.role.trim() || "No Role",
      department: form.department.trim() || "No Department"
    };

    fetch("http://localhost:3030/admin/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(res => {
        if (!res.ok) throw new Error("Server error: " + res.statusText);
        return res.text();
      })
      .then(msg => {
        alert(msg);
        setForm({ name: "", email: "", password: "", role: "", department: "" });
        fetchAdmins(); // refresh list
      })
      .catch(err => console.error("Error adding admin:", err));
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:3030/admin/delete/${id}`, {
      method: "DELETE"
    })
      .then(res => {
        if (!res.ok) throw new Error("Server error: " + res.statusText);
        return res.text();
      })
      .then(msg => {
        alert(msg);
        fetchAdmins(); // refresh list
      })
      .catch(err => console.error("Error deleting admin:", err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Services Panel</h2>

      <h3>Add New Admin</h3>
      <input placeholder="Name" name="name" value={form.name} onChange={handleChange} /><br />
      <input placeholder="Email" name="email" value={form.email} onChange={handleChange} /><br />
      <input placeholder="Password" name="password" value={form.password} onChange={handleChange} /><br />
      <input placeholder="Role" name="role" value={form.role} onChange={handleChange} /><br />
      <input placeholder="Department" name="department" value={form.department} onChange={handleChange} /><br />
      <button onClick={handleAddAdmin} style={{ marginTop: "10px" }}>Add Admin</button>

      <h3>Admin List</h3>
      {admins.length === 0 ? (
        <p>No admins found.</p>
      ) : (
        <ul>
          {admins.map(admin => (
            <li key={admin.id}>
              {admin.id} - {admin.name} - {admin.email} - {admin.role} - {admin.department}
              <button onClick={() => handleDelete(admin.id)} style={{ marginLeft: "10px" }}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;




