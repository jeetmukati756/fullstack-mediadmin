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

  const fetchUserAttendance = async () => {
    const res = await fetch(
      `${API}/api/user-attendance?searchKey=${searchKey}&value=${value}&from=${from}&to=${to}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const result = await res.json();
    setData(result.records || []);
    setSummary(result.summary || null);
  };

  const fetchAllStats = async () => {
    const res = await fetch(
      `${API}/api/all-attendance-stats?from=${from}&to=${to}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const result = await res.json();
    setData(result);
  };

  const handleSearch = () => {
  if (!from || !to) {
    return alert("Select date range");
  }

  if (mode === "user" && !value) {
    return alert("Enter search value");
  }

  if (mode === "user") {
    fetchUserAttendance();
  } else {
    fetchAllStats();
  }
};

  const deleteUserAttendance = async () => {
    if (!value || !from || !to) {
  return alert("Fill all fields");
}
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
   if (!from || !to) {
  return alert("Select date range");
}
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
    <>
      <h2>View Attendance</h2>

      {/* MODE */}
      <div>
        <button onClick={() => setMode("user")}>Particular User</button>
        <button onClick={() => setMode("all")}>All Users</button>
      </div>

      {/* FILTERS */}
      {mode === "user" && (
        <>
          <select value={searchKey} onChange={e => setSearchKey(e.target.value)}>
            <option value="email">Email</option>
            <option value="phone">Phone</option>
          </select>

          <input
            placeholder="Search"
            value={value}
            onChange={e => setValue(e.target.value)}
          />
        </>
      )}

      <input type="date" value={from} onChange={e => setFrom(e.target.value)} />
      <input type="date" value={to} onChange={e => setTo(e.target.value)} />

      <button onClick={handleSearch}>Search</button>

      {/* DELETE */}
      {mode === "user" ? (
        <button onClick={deleteUserAttendance}>Delete User Attendance</button>
      ) : (
        <button onClick={deleteAllAttendance}>Delete All Attendance</button>
      )}

      {/* RESULT */}
      <div style={{ maxHeight: "400px", overflowY: "auto" }}>
        {mode === "user" &&
          data.map((d, i) => (
            <div key={i}>
              {d.date} - {d.status}
            </div>
          ))}

        {mode === "all" &&
          data.map((u, i) => (
            <div key={i}>
              {u.name} → P:{u.present} A:{u.absent} N:{u.notRecorded}
            </div>
          ))}
      </div>

      {/* SUMMARY */}
      {summary && (
        <div>
          <p>Present: {summary.present}</p>
          <p>Absent: {summary.absent}</p>
          <p>Not Recorded: {summary.notRecorded}</p>
        </div>
      )}
    </>
  );
}

export default ViewAttendance;