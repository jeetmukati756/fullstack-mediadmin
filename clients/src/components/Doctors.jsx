import { useEffect, useState } from "react";

const Doctors = () => {
  const API = "https://fullstack-mediadmin.onrender.com";
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetch(`${API}/api/doctors`)
      .then(res => res.json())
      .then(data => {
  data.sort((a, b) => a.order_index - b.order_index);
  setDoctors(data);
});
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Our Doctors</h1>

      <div style={{ display: "grid", gap: "20px" }}>
        {doctors.map(doc => (
          <div key={doc.id} style={{ border: "1px solid #ccc", padding: "20px" }}>
            <img src={doc.image_url} width="120" />
            <h3>{doc.name}</h3>
            <p>{doc.degree}</p>
            <p>{doc.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Doctors;