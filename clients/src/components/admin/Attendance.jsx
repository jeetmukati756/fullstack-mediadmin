import { useEffect, useState } from "react";

function Attendance() {
  const [staffUsers, setStaffUsers] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [attendanceDate, setAttendanceDate] = useState("");
  const [isRecorded, setIsRecorded] = useState(false);
  const token = localStorage.getItem("token");
  const API = "https://fullstack-mediadmin.onrender.com";
  const [search, setSearch] = useState("");
const [searchKey, setSearchKey] = useState("firstName");
const [filteredUsers, setFilteredUsers] = useState([]);
  // 🔥 FETCH STAFF
  const fetchStaffUsers = async () => {
    const res = await fetch(`${API}/api/staff-users`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setStaffUsers(data);
  };

  // 🔥 FETCH ATTENDANCE BY DATE
  const fetchAttendanceByDate = async (date) => {
    if (!date) return;

    try {
      const res = await fetch(`${API}/api/attendance/${date}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await res.json();

      let updated = {};

      // default NOT MARKED
staffUsers.forEach(u => {
  updated[u.id] = "not_marked";
});

   if (Array.isArray(data) && data.length > 0) {
  setIsRecorded(true);
} else {
  setIsRecorded(false);

  // 👇 agar data empty hai to sab NOT MARKED hi rehne do
  setAttendance(updated);
  return;
}

// override with saved data
data.forEach(r => {
  updated[r.user_id] = r.status;
});

      setAttendance(updated);

    } catch (err) {
      console.error(err);
      alert("Failed to load attendance");
    }
  };

  // 🔥 SAVE
  const saveAttendance = async () => {
    if (!attendanceDate) return alert("Select date first");

    const records = staffUsers.map(u => ({
      user_id: u.id,
      status: attendance[u.id] || "not_marked"
    }));

    const res = await fetch(`${API}/api/attendance`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ date: attendanceDate, records })
    });

    const data = await res.json();
    alert(data.message);
    setIsRecorded(true);
  };

  useEffect(() => {
    fetchStaffUsers();
  }, []);
  useEffect(() => {
  const q = search.toLowerCase();

  setFilteredUsers(
    staffUsers.filter((u) => {

      // 👇 full name support
      if (searchKey === "fullName") {
        return `${u.firstName} ${u.lastName}`
          .toLowerCase()
          .includes(q);
      }

      const value = u[searchKey];
      if (!value) return false;

      return value.toString().toLowerCase().includes(q);
    })
  );
}, [search, searchKey, staffUsers]);

useEffect(() => {
  setFilteredUsers(staffUsers);
}, [staffUsers]);

  // 🔥 RUN WHEN DATE OR USERS CHANGE
  useEffect(() => {
    if (staffUsers.length > 0 && attendanceDate) {
      fetchAttendanceByDate(attendanceDate);
    }
  }, [attendanceDate, staffUsers]);

  return (
    <>
      <h2>Attendance</h2>

      <input
  type="date"
  value={attendanceDate}
  onChange={(e) => {
    setAttendanceDate(e.target.value);
    setAttendance({});
    setIsRecorded(false);
  }}
/>
{attendanceDate && (
  <div
    style={{
      display: "flex",
      gap: "10px",
      flexWrap: "wrap",
      marginTop: "10px"
    }}
  >

    
    <select
      value={searchKey}
      onChange={(e) => {
        setSearchKey(e.target.value);
        setSearch("");
      }}
      style={{
        padding: "8px",
        borderRadius: "20px",
        border: "1px solid #ccc"
      }}
    >
      <option value="firstName">First Name</option>
      <option value="lastName">Last Name</option>
      <option value="fullName">Full Name</option>
      <option value="email">Email</option>
      <option value="phone">Phone</option>
    </select>

    <input
      type="text"
      placeholder={`Search ${searchKey}`}
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "8px 12px",
        borderRadius: "20px",
        border: "1px solid #ccc",
        flex: 1,
        minWidth: "150px"
      }}
    />
  </div>
)}
{/* 👇 YE ADD KARNA HAI */}
{attendanceDate && (
  <p style={{ marginTop: "5px", fontWeight: "bold" }}>
    {isRecorded ? "✅ Attendance Recorded" : "❌ Not Recorded"}
  </p>
)}
      {/* 🔥 SCROLLABLE CONTAINER */}
      <div
        style={{
          maxHeight: "400px",
          overflowY: "auto",
          marginTop: "10px",
          border: "1px solid #ccc",
          padding: "10px",
          borderRadius: "8px"
        }}
      >
        {filteredUsers.map(u => (
          <div
            key={u.id}
            style={{
              borderBottom: "1px solid #ddd",
              padding: "10px 0"
            }}
          >
            <b>{u.firstName} {u.lastName}</b>

            <div>
              <label>
  <input
    type="radio"
    checked={attendance[u.id] === "present"}
    onChange={() =>
      setAttendance(prev => ({ ...prev, [u.id]: "present" }))
    }
  />
  Present
</label>

<label style={{ marginLeft: "10px" }}>
  <input
    type="radio"
    checked={attendance[u.id] === "absent"}
    onChange={() =>
      setAttendance(prev => ({ ...prev, [u.id]: "absent" }))
    }
  />
  Absent
</label>

<label style={{ marginLeft: "10px" }}>
  <input
    type="radio"
    checked={attendance[u.id] === "not_marked"}
    onChange={() =>
      setAttendance(prev => ({ ...prev, [u.id]: "not_marked" }))
    }
  />
  Not Marked
</label>

              <label style={{ marginLeft: "10px" }}>
                <input
                  type="radio"
                  checked={attendance[u.id] === "absent"}
                  onChange={() =>
                    setAttendance(prev => ({ ...prev, [u.id]: "absent" }))
                  }
                />
                Absent
              </label>
            </div>
          </div>
        ))}
      </div>

      <button style={{ marginTop: "10px" }} onClick={saveAttendance}>
  {isRecorded ? "Update Attendance" : "Save Attendance"}
</button>
    </>
  );
}

export default Attendance;