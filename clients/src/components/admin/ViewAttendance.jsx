import { useState } from "react";

export default function ViewAttendance() {
  const API = "https://fullstack-mediadmin.onrender.com";
  const token = localStorage.getItem("token");

  const [mode, setMode] = useState("user");
  const [searchKey, setSearchKey] = useState("email");
  const [value, setValue] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchUserAttendance = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API}/api/user-attendance?searchKey=${searchKey}&value=${value}&from=${from}&to=${to}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const result = await res.json();
      setData(result.records || []);
      setSummary(result.summary || null);
    } catch {
      alert("Error fetching data");
    }
    setLoading(false);
  };

  const fetchAllStats = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API}/api/all-attendance-stats?from=${from}&to=${to}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const result = await res.json();
      setData(result);
    } catch {
      alert("Error fetching stats");
    }
    setLoading(false);
  };

  const handleSearch = () => {
    if (!from || !to) return alert("Select date range");
    if (mode === "user" && !value) return alert("Enter search value");

    mode === "user" ? fetchUserAttendance() : fetchAllStats();
  };

  return (
    <div className="app-container">
      <style>{`
        .app-container {
          padding: 10px;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }

        .header h2 {
          font-size: 24px;
          color: #1e293b;
        }

        .toggle {
          display: flex;
          gap: 10px;
        }

        .toggle button {
          padding: 8px 14px;
          border-radius: 20px;
          border: none;
          cursor: pointer;
          background: #e2e8f0;
        }

        .active {
          background: linear-gradient(135deg, #3b82f6, #6366f1);
          color: white;
        }

        .search-box {
          padding: 10px 15px;
          border-radius: 25px;
          border: 1px solid #cbd5e1;
          outline: none;
          width: 100%;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
        }

        .card {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(12px);
          border-radius: 16px;
          padding: 18px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          border: 1px solid rgba(255,255,255,0.4);
          transition: 0.3s ease;
        }

        .card:hover {
          transform: translateY(-5px);
        }

        .badge-green {
          color: #16a34a;
          font-weight: 600;
        }

        .badge-red {
          color: #dc2626;
          font-weight: 600;
        }

        .summary {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-top: 20px;
        }

        .summary div {
          padding: 15px;
          border-radius: 12px;
          text-align: center;
          font-weight: 600;
        }

        .green { background: #dcfce7; }
        .red { background: #fee2e2; }
        .yellow { background: #fef9c3; }

        .btn {
          padding: 10px 15px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg, #3b82f6, #6366f1);
          color: white;
        }

      `}</style>

      <div className="header">
        <h2>Attendance</h2>

        <div className="toggle">
          <button
            className={mode === "user" ? "active" : ""}
            onClick={() => setMode("user")}
          >
            User
          </button>
          <button
            className={mode === "all" ? "active" : ""}
            onClick={() => setMode("all")}
          >
            All
          </button>
        </div>
      </div>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
        {mode === "user" && (
          <>
            <select
              className="search-box"
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value)}
            >
              <option value="email">Email</option>
              <option value="phone">Phone</option>
            </select>

            <input
              className="search-box"
              placeholder="Search..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </>
        )}

        <input type="date" className="search-box" value={from} onChange={(e) => setFrom(e.target.value)} />
        <input type="date" className="search-box" value={to} onChange={(e) => setTo(e.target.value)} />

        <button className="btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid">
          {mode === "user" &&
            data.map((d, i) => (
              <div key={i} className="card">
                <div><b>Date:</b> {d.date}</div>
                <div className={d.status === "Present" ? "badge-green" : "badge-red"}>
                  {d.status}
                </div>
              </div>
            ))}

          {mode === "all" &&
            data.map((u, i) => (
              <div key={i} className="card">
                <div><b>{u.name}</b></div>
                <div>P: {u.present}</div>
                <div>A: {u.absent}</div>
                <div>N: {u.notRecorded}</div>
              </div>
            ))}
        </div>
      )}

      {summary && (
        <div className="summary">
          <div className="green">Present: {summary.present}</div>
          <div className="red">Absent: {summary.absent}</div>
          <div className="yellow">Not Recorded: {summary.notRecorded}</div>
        </div>
      )}
    </div>
  );
}