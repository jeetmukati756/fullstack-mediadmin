import { useEffect, useState } from "react";

const API = "https://fullstack-mediadmin.onrender.com";

function Gallery() {
  const [images, setImages] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch(`${API}/api/gallery?sort=newest`)
      .then(res => res.json())
      .then(data => setImages(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Gallery</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, 200px)", gap: "15px" }}>
        {images.map((img, i) => (
          <div key={img.id}>
            <img
              src={img.image_url}
              width="200"
              style={{ cursor: "pointer" }}
              onClick={() => setSelected(i)}
            />
            <p>{img.caption}</p>
          </div>
        ))}
      </div>

      {/* 🔥 LIGHTBOX */}
      {selected !== null && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "#000000cc",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}
  >
    <span
      onClick={() => setSelected(null)}
      style={{
        position: "absolute",
        top: "20px",
        right: "30px",
        fontSize: "30px",
        color: "#fff",
        cursor: "pointer"
      }}
    >
      ✕
    </span>

    <img
      src={images[selected].image_url}
      style={{ maxHeight: "90%" }}
    />
  </div>
)}
    </div>
  );
}

export default Gallery;