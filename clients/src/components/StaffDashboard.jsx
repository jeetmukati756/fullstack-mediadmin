import { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { Helmet } from "react-helmet-async";

function StaffDashboard() {
  const API = "https://fullstack-mediadmin.onrender.com";
  const token = localStorage.getItem("token");

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const fetchData = async () => {
    if (!from || !to) return alert("Select date range");
    if (new Date(from) > new Date(to))
      return alert("Invalid date range");

    setLoading(true);
    try {
      const res = await fetch(
        `${API}/api/my-attendance?from=${from}&to=${to}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const result = await res.json();

      if (!res.ok) {
        alert(result.message || "Error");
        setData([]);
      } else {
        setData(Array.isArray(result) ? result : []);
      }
    } catch {
      alert("Error fetching data");
    }
    setLoading(false);
  };

  const downloadExcel = () => {
    if (!data.length) return alert("No data");

    const excelData = data.map(d => ({
      Date: new Date(d.date).toLocaleDateString("en-GB"),
      Status: d.status,
      Morning: d.morning ? "✔️" : "",
      Afternoon: d.afternoon ? "✔️" : "",
      Night: d.night ? "✔️" : ""
    }));

    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Attendance");

    const buffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });

    saveAs(new Blob([buffer]), `attendance_${from}_to_${to}.xlsx`);
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc, #eef2ff)",
        padding: "30px",
        fontFamily: "Inter, sans-serif"
      }}
    >
      <Helmet>
        <title>Staff Dashboard</title>
      </Helmet>

      {/* HEADER */}
      <div style={{ marginBottom: "25px" }}>
        <h1 style={{ fontSize: "30px", fontWeight: "600", color: "#1e293b" }}>
          📊 My Attendance
        </h1>
        <p style={{ color: "#64748b" }}>
          Track and export your attendance records
        </p>
      </div>

      {/* FILTER CARD */}
      <div style={card}>
        <input
          type="date"
          value={from}
          onChange={e => setFrom(e.target.value)}
          style={input}
        />
        <input
          type="date"
          value={to}
          onChange={e => setTo(e.target.value)}
          style={input}
        />

        <button style={primaryBtn} onClick={fetchData}>
          🔍 Search
        </button>

        <button style={secondaryBtn} onClick={downloadExcel}>
          ⬇️ Export
        </button>
      </div>

      {/* DATA CARD */}
      <div style={{ ...card, marginTop: "20px", maxHeight: "400px", overflow: "auto" }}>
        {loading ? (
          <p style={{ textAlign: "center" }}>⏳ Loading...</p>
        ) : data.length === 0 ? (
          <p style={{ textAlign: "center", color: "#94a3b8" }}>
            No data found
          </p>
        ) : (
          data.map((d, i) => (
            <div key={i} style={row}>
              <span style={{ color: "#334155" }}>
                {new Date(d.date).toLocaleDateString("en-GB")}
              </span>

              <div style={{ display: "flex", gap: "8px" }}>
                {d.status === "present" && (
                  <>
                    {d.morning && <Badge text="Morning" bg="#dcfce7" color="#166534" />}
                    {d.afternoon && <Badge text="Afternoon" bg="#dbeafe" color="#1e40af" />}
                    {d.night && <Badge text="Night" bg="#ede9fe" color="#5b21b6" />}
                  </>
                )}

                {d.status === "absent" && (
                  <Badge text="Absent" bg="#fee2e2" color="#991b1b" />
                )}

                {d.status === "not_marked" && (
                  <Badge text="Not Marked" bg="#fef9c3" color="#854d0e" />
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <button style={{ ...secondaryBtn, marginTop: "20px" }} onClick={handleLogout}>
        🚪 Logout
      </button>
    </div>
  );
}

/* 🔥 STYLES */

const card = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
  padding: "20px",
  borderRadius: "16px",
  background: "rgba(255,255,255,0.7)",
  backdropFilter: "blur(10px)",
  boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
};

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #e2e8f0",
  background: "#fff"
};

const primaryBtn = {
  padding: "10px 16px",
  borderRadius: "10px",
  border: "none",
  background: "#6366f1",
  color: "#fff",
  cursor: "pointer"
};

const secondaryBtn = {
  padding: "10px 16px",
  borderRadius: "10px",
  border: "1px solid #e2e8f0",
  background: "#fff",
  cursor: "pointer"
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  padding: "12px",
  borderBottom: "1px solid #f1f5f9"
};

function Badge({ text, bg, color }) {
  return (
    <span
      style={{
        background: bg,
        color: color,
        padding: "4px 10px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: "500"
      }}
    >
      {text}
    </span>
  );
}

export default StaffDashboard;