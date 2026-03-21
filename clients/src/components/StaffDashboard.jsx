import {useEffect,useState} from "react"
import { Helmet } from "react-helmet-async";
function StaffDashboard(){

const [attendance,setAttendance] = useState([])
const token = localStorage.getItem("token")

useEffect(()=>{

fetch("https://fullstack-mediadmin.onrender.com/api/my-attendance",{
headers:{Authorization:`Bearer ${token}`}
})
.then(res=>res.json())
.then(data=>{
if(data.message){
alert(data.message)
return
}
setAttendance(data)
})
},[token])

const handleLogout = () => {
localStorage.removeItem("token")
localStorage.removeItem("role")
window.location.href="/login"
}

return(

<div style={{padding:"40px"}}>
<Helmet>
  <title>Staff Dashboard | Shri Gurupad Hospital</title>
  <meta name="robots" content="noindex, nofollow" />
</Helmet>
<h1>Staff Dashboard</h1>

<h2>My Attendance</h2>

{attendance.length === 0 ? (
<p>No attendance found</p>
) : (
attendance.map((a,i)=>(
<div
key={i}
style={{
color: a.status === "present" ? "green" : "red",
fontWeight: "bold"
}}
>
{a.date.slice(0,10)} - {a.status}
</div>
))
)}

<button onClick={handleLogout}>Logout</button>

</div>

)

}

export default StaffDashboard;