import { useEffect, useState } from "react";

const API = "https://fullstack-mediadmin.onrender.com";

function GalleryAdmin() {
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");
const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  const fetchImages = async () => {
    const res = await fetch(`${API}/api/gallery`);
    const data = await res.json();
    setImages(data);
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleUpload = async () => {
  if (!file) return alert("Select image");

  setLoading(true);

  const formData = new FormData();
  formData.append("image", file);
  formData.append("caption", caption);

  const res = await fetch(`${API}/api/gallery`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: formData
  });

  const data = await res.json();
  alert(data.message);

  setLoading(false);
  setFile(null);
  setCaption("");
  fetchImages();
};

  const handleDelete = async (id) => {
    if (!confirm("Delete?")) return;

    const res = await fetch(`${API}/api/gallery/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();
    alert(data.message);
    fetchImages();
  };

  return (
    <div>
      <h2>Manage Gallery</h2>

      <div>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <input
          type="text"
          placeholder="Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />
        <button onClick={handleUpload} disabled={loading}>
  {loading ? "Uploading..." : "Upload"}
</button>
      </div>

      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))",
    gap: "15px"
  }}
>
        {images.map((img) => (
          <div key={img.id}>
            <img
  src={img.image_url}
  alt={img.caption || "Hospital image"}
  width="200"
  style={{ cursor: "pointer" }}
  onClick={() => setSelected(i)}
/>
            <p>{img.caption}</p>
            <button onClick={() => handleDelete(img.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GalleryAdmin;