import { useEffect, useState } from "react";

export default function ContributorsAdmin() {
  const API = "https://fullstack-mediadmin.onrender.com";
  const token = localStorage.getItem("token");

  const [contributors, setContributors] = useState([]);
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);

  const fetchData = async () => {
    const res = await fetch(`${API}/api/contributors`);
    const data = await res.json();
    setContributors(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async () => {
    if (!name) return alert("Name required");

    const formData = new FormData();
    formData.append("name", name);
    if (image) formData.append("image", image);

    await fetch(`${API}/api/contributors`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    setName("");
    setImage(null);
    fetchData();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/api/contributors/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    fetchData();
  };

  return (
    <div>
      <h2>Add Contributor</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button onClick={handleAdd}>Add</button>

      <hr />

      <h2>All Contributors</h2>

      {contributors.map((c) => (
        <div key={c.id} style={{ marginBottom: "10px" }}>
          <span>{c.name}</span>
          <button onClick={() => handleDelete(c.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}