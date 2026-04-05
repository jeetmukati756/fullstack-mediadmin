import { useEffect, useState } from "react";

const API = "https://fullstack-mediadmin.onrender.com";

function Gallery() {
  const [images, setImages] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch(`${API}/api/gallery?sort=newest`)
      .then((res) => res.json())
      .then((data) => setImages(data));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>✨ Our Gallery</h2>

      {/* GRID */}
      <div style={styles.grid}>
        {images.map((img, i) => (
          <div
            key={img.id}
            style={styles.card}
            onClick={() => setSelected(i)}
          >
            <img src={img.image_url} style={styles.image} />

            <div style={styles.overlay}>
              <p style={styles.caption}>{img.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 🔥 LIGHTBOX */}
      {selected !== null && (
        <div style={styles.lightbox}>
          {/* CLOSE */}
          <span style={styles.close} onClick={() => setSelected(null)}>
            ✕
          </span>

          {/* LEFT */}
          <span
            style={styles.arrowLeft}
            onClick={() =>
              setSelected((prev) =>
                prev === 0 ? images.length - 1 : prev - 1
              )
            }
          >
            ‹
          </span>

          {/* IMAGE */}
          <img
            src={images[selected].image_url}
            style={styles.lightImage}
          />

          {/* RIGHT */}
          <span
            style={styles.arrowRight}
            onClick={() =>
              setSelected((prev) =>
                prev === images.length - 1 ? 0 : prev + 1
              )
            }
          >
            ›
          </span>

          {/* CAPTION */}
          <p style={styles.lightCaption}>
            {images[selected].caption}
          </p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
  padding: "40px 10px", // 🔥 15 → 10
  background: "linear-gradient(135deg, #f5f7fa, #e4ecf7)",
  minHeight: "100vh",
  textAlign: "center",
  overflowX: "hidden",
},

  heading: {
    fontSize: "32px",
    marginBottom: "30px",
    fontWeight: "bold",
    color: "#333",
  },

  grid: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", // 🔥 180 bhi safe ho jayega
  gap: "12px", // 🔥 thoda kam gap
},

  card: {
  position: "relative",
  overflow: "hidden",
  borderRadius: "15px",
  cursor: "pointer",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  transition: "transform 0.3s ease",
  background: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 0, // 🔥 MOST IMPORTANT FIX
},

  image: {
  width: "100%",
  height: "200px", // 🔥 thoda aur reduce
  objectFit: "contain",
  background: "#fff",
},

  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
    color: "#fff",
    padding: "15px",
    opacity: 0,
    transition: "0.3s",
  },

  caption: {
    margin: 0,
    fontSize: "14px",
  },

  lightbox: {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.95)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",
  zIndex: 9999, // 🔥 FIX (navbar se upar)
},

  lightImage: {
  maxWidth: "95%",
  maxHeight: "85%",
  objectFit: "contain", // 🔥 ensure no crop fullscreen me bhi
  borderRadius: "10px",
},

  close: {
  position: "fixed", // 🔥 absolute se fixed kr diya
  top: "20px",
  right: "20px",
  fontSize: "28px",
  color: "#fff",
  background: "rgba(0,0,0,0.6)", // 🔥 visible bg
  padding: "8px 14px",
  borderRadius: "50%",
  cursor: "pointer",
  zIndex: 10000, // 🔥 sabse upar
  backdropFilter: "blur(5px)",
},

  arrowLeft: {
    position: "absolute",
    left: "30px",
    fontSize: "40px",
    color: "#fff",
    cursor: "pointer",
  },

  arrowRight: {
    position: "absolute",
    right: "30px",
    fontSize: "40px",
    color: "#fff",
    cursor: "pointer",
  },

  lightCaption: {
    color: "#ddd",
    marginTop: "15px",
  },
};

/* 🔥 HOVER EFFECTS (IMPORTANT) */
styles.card[":hover"] = {
  transform: "scale(1.05)",
};

styles.card[":hover"] = styles.card;

export default Gallery;