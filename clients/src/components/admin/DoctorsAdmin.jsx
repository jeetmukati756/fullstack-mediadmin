import { useEffect, useState } from "react";

export default function DoctorsAdmin() {
  const API = "https://fullstack-mediadmin.onrender.com";
  const token = localStorage.getItem("token");

  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    degree: "",
    description: "",
    order_index: 0
  });
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);

  const fetchDoctors = async () => {
    const res = await fetch(`${API}/api/doctors`);
    const data = await res.json();
    setDoctors(data);
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleSubmit = async () => {
    const fd = new FormData();
    Object.keys(form).forEach((k) => fd.append(k, form[k]));
    if (image) fd.append("image", image);

    const url = editId
      ? `${API}/api/doctors/${editId}`
      : `${API}/api/doctors`;

    const method = editId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { Authorization: `Bearer ${token}` },
      body: fd
    });

    setForm({ name: "", degree: "", description: "", order_index: 0 });
    setImage(null);
    setEditId(null);
    fetchDoctors();
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/api/doctors/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchDoctors();
  };

  const handleEdit = (doc) => {
    setEditId(doc.id);
    setForm({
      name: doc.name,
      degree: doc.degree,
      description: doc.description,
      order_index: doc.order_index
    });
  };

  return (
    <div>
      <h2>Doctors Management</h2>

      <input placeholder="Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/>
      <input placeholder="Degree" value={form.degree} onChange={(e)=>setForm({...form,degree:e.target.value})}/>
      <input placeholder="Order" type="number" value={form.order_index} onChange={(e)=>setForm({...form,order_index:e.target.value})}/>
      <textarea placeholder="Description" value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})}/>
      <input type="file" onChange={(e)=>setImage(e.target.files[0])}/>

      <button onClick={handleSubmit}>
        {editId ? "Update" : "Add"}
      </button>

      <hr />

      {doctors.map((d) => (
        <div key={d.id}>
          <img src={d.image_url} width="80"/>
          <h4>{d.name}</h4>
          <button onClick={()=>handleEdit(d)}>Edit</button>
          <button onClick={()=>handleDelete(d.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}