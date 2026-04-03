import { useEffect, useState } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable
} from "@hello-pangea/dnd";

export default function DoctorsAdmin() {
  const API = "https://fullstack-mediadmin.onrender.com";
  const token = localStorage.getItem("token");
const [isOrderChanged, setIsOrderChanged] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    degree: "",
    description: ""
  });
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);

  const fetchDoctors = async () => {
  const res = await fetch(`${API}/api/doctors`);
  const data = await res.json();

  // 🔥 ensure sorted
  data.sort((a, b) => a.order_index - b.order_index);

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

    setForm({ name: "", degree: "", description: "" });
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
      description: doc.description
    });
  };
const handleSaveOrder = async () => {
  try {
    const order = doctors.map((d) => d.id);

    const res = await fetch(`${API}/api/doctors/reorder`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ order })
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message);
    }

    alert("Order saved ✅");
    setIsOrderChanged(false);
    fetchDoctors(); // re-sync
  } catch (err) {
    console.error(err);
    alert("Failed to save order ❌");
  }
};
const handleDragEnd = (result) => {
  if (!result.destination) return;

  const items = Array.from(doctors);
  const [moved] = items.splice(result.source.index, 1);
  items.splice(result.destination.index, 0, moved);

  setDoctors(items);
  setIsOrderChanged(true); // 👈 mark change
};

  return (
    <div>
      <h2>Doctors Management</h2>

      {/* FORM */}
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />
      <input
        placeholder="Degree"
        value={form.degree}
        onChange={(e) =>
          setForm({ ...form, degree: e.target.value })
        }
      />
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />
      <input type="file" onChange={(e) => setImage(e.target.files[0])} />

      <button onClick={handleSubmit}>
        {editId ? "Update" : "Add"}
      </button>
{isOrderChanged && (
  <button onClick={handleSaveOrder} style={{ marginBottom: "20px" }}>
    Save Order
  </button>
)}
      <hr />

      {/* DRAG LIST */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="doctors">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps}>
              {doctors.map((doc, index) => (
                <Draggable
                  key={doc.id.toString()}
                  draggableId={doc.id.toString()}
                  index={index}
                >
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{
                        border: "1px solid #ccc",
                        padding: "10px",
                        marginBottom: "10px",
                        background: "#fff",
                        ...provided.draggableProps.style
                      }}
                    >
                      <img src={doc.image_url} width="80" />
                      <h4>{doc.name}</h4>

                      <button onClick={() => handleEdit(doc)}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(doc.id)}>
                        Delete
                      </button>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}