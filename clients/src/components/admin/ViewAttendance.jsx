import { useState } from "react";

function ViewAttendance() {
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
    } catch (err) {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6">
      <div className="max-w-5xl mx-auto bg-white/5 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/10">
        <h2 className="text-2xl font-bold mb-6 text-center">📊 Attendance Dashboard</h2>

        {/* MODE */}
        <div className="flex gap-4 mb-6 justify-center">
          <button
            onClick={() => setMode("user")}
            className={`px-4 py-2 rounded-xl transition ${mode === "user" ? "bg-blue-500" : "bg-white/10 hover:bg-white/20"}`}
          >
            Particular User
          </button>
          <button
            onClick={() => setMode("all")}
            className={`px-4 py-2 rounded-xl transition ${mode === "all" ? "bg-green-500" : "bg-white/10 hover:bg-white/20"}`}
          >
            All Users
          </button>
        </div>

        {/* FILTERS */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          {mode === "user" && (
            <>
              <select
                value={searchKey}
                onChange={e => setSearchKey(e.target.value)}
                className="p-2 rounded-lg bg-white/10 border border-white/20"
              >
                <option value="email">Email</option>
                <option value="phone">Phone</option>
              </select>

              <input
                placeholder="Search value"
                value={value}
                onChange={e => setValue(e.target.value)}
                className="p-2 rounded-lg bg-white/10 border border-white/20"
              />
            </>
          )}

          <input
            type="date"
            value={from}
            onChange={e => setFrom(e.target.value)}
            className="p-2 rounded-lg bg-white/10 border border-white/20"
          />

          <input
            type="date"
            value={to}
            onChange={e => setTo(e.target.value)}
            className="p-2 rounded-lg bg-white/10 border border-white/20"
          />
        </div>

        {/* ACTIONS */}
        <div className="flex flex-wrap gap-4 justify-center mb-6">
          <button
            onClick={handleSearch}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl shadow-lg hover:scale-105 transition"
          >
            🔍 Search
          </button>

          {mode === "user" ? (
            <button
              onClick={deleteUserAttendance}
              className="px-6 py-2 bg-red-500 rounded-xl hover:scale-105 transition"
            >
              🗑 Delete User
            </button>
          ) : (
            <button
              onClick={deleteAllAttendance}
              className="px-6 py-2 bg-red-700 rounded-xl hover:scale-105 transition"
            >
              ⚠️ Delete All
            </button>
          )}
        </div>

        {/* RESULT */}
        <div className="max-h-80 overflow-y-auto space-y-2">
          {loading && <p className="text-center">Loading...</p>}

          {!loading && mode === "user" && data.map((d, i) => (
            <div key={i} className="p-3 bg-white/10 rounded-lg flex justify-between">
              <span>{d.date}</span>
              <span className={d.status === "Present" ? "text-green-400" : "text-red-400"}>
                {d.status}
              </span>
            </div>
          ))}

          {!loading && mode === "all" && data.map((u, i) => (
            <div key={i} className="p-3 bg-white/10 rounded-lg flex justify-between">
              <span>{u.name}</span>
              <span>
                P:{u.present} | A:{u.absent} | N:{u.notRecorded}
              </span>
            </div>
          ))}
        </div>

        {/* SUMMARY */}
        {summary && (
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div className="bg-green-500/20 p-4 rounded-xl">Present: {summary.present}</div>
            <div className="bg-red-500/20 p-4 rounded-xl">Absent: {summary.absent}</div>
            <div className="bg-yellow-500/20 p-4 rounded-xl">Not Recorded: {summary.notRecorded}</div>
          </div>
        )}
      </div>
    </div>
  );
}
export default ViewAttendance();