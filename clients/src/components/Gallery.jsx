import { useEffect, useState } from "react";

const API = "https://fullstack-mediadmin.onrender.com";

function Gallery() {
  const [images, setImages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/api/gallery?sort=newest`)
      .then((res) => res.json())
      .then((data) => {
        setImages(data || []);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load images");
        setLoading(false);
      });
  }, []);

  const nextImage = () => {
    setSelected((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setSelected((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Gallery
      </h2>

      {/* 🔥 LOADING */}
      {loading && (
        <p className="text-center text-gray-500">Loading images...</p>
      )}

      {/* ❌ ERROR */}
      {error && (
        <p className="text-center text-red-500">{error}</p>
      )}

      {/* 🖼️ GRID */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {images.map((img, i) => (
          <div
            key={img.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition duration-300"
          >
            <div className="overflow-hidden">
              <img
                src={img.image_url}
                alt={img.caption || "gallery"}
                onClick={() => setSelected(i)}
                className="w-full h-52 object-cover cursor-pointer transform group-hover:scale-110 transition duration-300"
              />
            </div>

            <p className="p-3 text-sm text-gray-600 text-center">
              {img.caption || "No caption"}
            </p>
          </div>
        ))}
      </div>

      {/* 🔥 LIGHTBOX */}
      {selected !== null && images[selected] && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

          {/* CLOSE */}
          <span
            onClick={() => setSelected(null)}
            className="absolute top-5 right-8 text-white text-4xl cursor-pointer hover:text-red-400"
          >
            ✕
          </span>

          {/* PREV */}
          <button
            onClick={prevImage}
            className="absolute left-5 text-white text-4xl hover:scale-125 transition"
          >
            ‹
          </button>

          {/* IMAGE */}
          <img
            src={images[selected].image_url}
            alt="preview"
            className="max-h-[85%] max-w-[90%] rounded-xl shadow-lg"
          />

          {/* NEXT */}
          <button
            onClick={nextImage}
            className="absolute right-5 text-white text-4xl hover:scale-125 transition"
          >
            ›
          </button>

          {/* CAPTION */}
          <p className="absolute bottom-10 text-white text-sm bg-black/50 px-4 py-2 rounded">
            {images[selected].caption || "No caption"}
          </p>
        </div>
      )}
    </div>
  );
}

export default Gallery;