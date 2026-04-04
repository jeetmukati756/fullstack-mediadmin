import { useEffect, useState } from "react";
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

    setLoading(true);
    try {
      const res = await fetch(
        `${API}/api/my-attendance?from=${from}&to=${to}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const result = await res.json();
      setData(result);
    } catch {
      alert("Error fetching data");
    }
    setLoading(false);
  };

  // 🔥 Excel Download
  const downloadExcel = () => {
    if (data.length === 0) return alert("No data");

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

    saveAs(
      new Blob([buffer]),
      `attendance_${from}_to_${to}.xlsx`
    );
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div style={{ padding: "20px" }}>
      <Helmet>
        <title>Staff Dashboard</title>
      </Helmet>

      <h2>My Attendance</h2>

      {/* 🔥 FILTER */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <input type="date" value={from} onChange={e => setFrom(e.target.value)} />
        <input type="date" value={to} onChange={e => setTo(e.target.value)} />

        <button onClick={fetchData}>🔍 Search</button>
        <button onClick={downloadExcel}>⬇️ Excel</button>
      </div>

      {/* 🔥 DATA BOX */}
      <div
        style={{
          marginTop: "20px",
          maxHeight: "400px",
          overflowY: "auto",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "10px"
        }}
      >
        {loading ? (
          <p>Loading...</p>
        ) : data.length === 0 ? (
          <p>No data found</p>
        ) : (
          data.map((d, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #eee",
                padding: "8px 0"
              }}
            >
              <span>
                {new Date(d.date).toLocaleDateString("en-GB")}
              </span>

              <div style={{ display: "flex", gap: "10px" }}>
                {d.status === "present" && (
                  <>
                    {d.morning && <span>Mor ✔️</span>}
                    {d.afternoon && <span>Aft ✔️</span>}
                    {d.night && <span>Nyt ✔️</span>}
                  </>
                )}

                {d.status === "absent" && (
                  <span style={{ color: "red" }}>Absent</span>
                )}

                {d.status === "not_marked" && (
                  <span style={{ color: "orange" }}>Not Marked</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <button style={{ marginTop: "20px" }} onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default StaffDashboard;