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

  const inputStyle = "w-full px-4 py-2 rounded-xl bg-white/5 border border-white/20 focus:border-blue-400 focus:ring-2 focus:ring-blue-500 outline-none transition placeholder:text-gray-400";

  const buttonPrimary = "px-6 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 shadow-lg hover:scale-105 hover:shadow-blue-500/40 transition-all duration-200";

  const buttonDanger = "px-6 py-2 rounded-xl bg-gradient-to-r from-red-500 to-red-700 shadow-lg hover:scale-105 hover:shadow-red-500/40 transition-all duration-200";

  const toggleBtn = (active) =>
    `px-5 py-2 rounded-xl font-medium transition-all duration-200 ${
      active
        ? "bg-gradient-to-r from-blue-500 to-indigo-500 shadow-md"
        : "bg-white/10 hover:bg-white/20"
    }`;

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

  const deleteUserAttendance = async () => {
    if (!value || !from || !to) return alert("Fill all fields");
    if (!window.confirm("Delete user attendance?")) return;

    await fetch(`${API}/api/attendance/user`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ searchKey, value, from, to })
    });

    alert("Deleted");
  };

  const deleteAllAttendance = async () => {
    if (!from || !to) return alert("Select date range");
    if (!window.confirm("⚠️ Delete ALL attendance?")) return;

    await fetch(`${API}/api/attendance/all`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ from, to })
    });

    alert("Deleted all");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-5xl mx-auto bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/10">
        <h2 className="text-3xl font-bold mb-8 text-center tracking-wide">
          📊 Attendance Dashboard
        </h2>

        {/* MODE */}
        <div className="flex gap-4 mb-8 justify-center">
          <button onClick={() => setMode("user")} className={toggleBtn(mode === "user")}>
            👤 Particular User
          </button>
          <button onClick={() => setMode("all")} className={toggleBtn(mode === "all")}>
            👥 All Users
          </button>
        </div>

        {/* FILTERS */}
        <div className="grid md:grid-cols-4 gap-5 mb-8">
          {mode === "user" && (
            <>
              <select
                value={searchKey}
                onChange={e => setSearchKey(e.target.value)}
                className={inputStyle}
              >
                <option value="email">Email</option>
                <option value="phone">Phone</option>
              </select>

              <input
                placeholder="Enter email or phone..."
                value={value}
                onChange={e => setValue(e.target.value)}
                className={inputStyle}
              />
            </>
          )}

          <input
            type="date"
            value={from}
            onChange={e => setFrom(e.target.value)}
            className={inputStyle}
          />

          <input
            type="date"
            value={to}
            onChange={e => setTo(e.target.value)}
            className={inputStyle}
          />
        </div>

        {/* ACTIONS */}
        <div className="flex flex-wrap gap-5 justify-center mb-8">
          <button onClick={handleSearch} className={buttonPrimary}>
            🔍 Search Attendance
          </button>

          {mode === "user" ? (
            <button onClick={deleteUserAttendance} className={buttonDanger}>
              🗑 Delete User Data
            </button>
          ) : (
            <button onClick={deleteAllAttendance} className={buttonDanger}>
              ⚠️ Delete All Data
            </button>
          )}
        </div>

        {/* RESULT */}
        <div className="max-h-80 overflow-y-auto space-y-3">
          {loading && <p className="text-center animate-pulse">Loading...</p>}

          {!loading && mode === "user" && data.map((d, i) => (
            <div key={i} className="p-4 bg-white/5 rounded-xl flex justify-between items-center hover:bg-white/10 transition">
              <span className="font-medium">{d.date}</span>
              <span className={`font-semibold ${d.status === "Present" ? "text-green-400" : "text-red-400"}`}>
                {d.status}
              </span>
            </div>
          ))}

          {!loading && mode === "all" && data.map((u, i) => (
            <div key={i} className="p-4 bg-white/5 rounded-xl flex justify-between items-center hover:bg-white/10 transition">
              <span className="font-medium">{u.name}</span>
              <span className="text-sm">
                P:{u.present} | A:{u.absent} | N:{u.notRecorded}
              </span>
            </div>
          ))}
        </div>

        {/* SUMMARY */}
        {summary && (
          <div className="mt-8 grid grid-cols-3 gap-5 text-center">
            <div className="bg-green-500/20 p-5 rounded-2xl shadow">Present: {summary.present}</div>
            <div className="bg-red-500/20 p-5 rounded-2xl shadow">Absent: {summary.absent}</div>
            <div className="bg-yellow-500/20 p-5 rounded-2xl shadow">Not Recorded: {summary.notRecorded}</div>
          </div>
        )}
      </div>
    </div>
  );
}
