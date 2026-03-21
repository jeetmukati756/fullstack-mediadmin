import {useState} from "react"
import { useNavigate } from "react-router-dom"
import { Helmet } from "react-helmet-async";
function ForgotPassword(){

const [email,setEmail] = useState("")
const [sending, setSending] = useState(false)
const [otp,setOtp] = useState("")
const [password,setPassword] = useState("")
const [step,setStep] = useState(1)
const navigate = useNavigate()


const sendOtp = async ()=>{
setSending(true)

try{
const res = await fetch("https://fullstack-mediadmin.onrender.com/api/send-reset-otp",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({email})
})

const data = await res.json()

if(res.ok){
setStep(2)
}

alert(data.message)

}catch(err){
console.error(err)
alert("Something went wrong")
}
finally{
setSending(false)
}
}
const verifyOtp = async ()=>{

const res = await fetch("https://fullstack-mediadmin.onrender.com/api/verify-reset-otp",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body:JSON.stringify({email,otp})
})

const data = await res.json()

if(res.ok){
setStep(3)
}else{
alert(data.message)
}

}
const resetPassword = async ()=>{

const res = await fetch("https://fullstack-mediadmin.onrender.com/api/reset-password",{
method:"POST",
headers:{ "Content-Type":"application/json"},
body:JSON.stringify({email,newPassword:password})
})

const data = await res.json()

if(res.ok){
alert("Password updated successfully")
navigate("/login")
}else{
alert(data.message)
}

}

return(
<div style={{padding:"40px"}}>
<Helmet>
  <title>Reset Password | Shri Gurupad Hospital</title>
  <meta name="robots" content="noindex, nofollow" />
</Helmet>
<h1>Reset Your Password</h1>
<p>
  Enter your registered email to receive an OTP and reset your password securely.
</p>

{step===1 && (
<>
<input
type="email"
placeholder="Enter your email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
style={{display:"block",marginBottom:"10px"}}
/>

<button onClick={sendOtp} disabled={sending}>
{sending ? "Sending Verification Code..." : "Send Verification Code"}
</button>
</>
)}

{step===2 && (
<>
<input
type="text"
placeholder="Enter OTP"
value={otp}
onChange={(e)=>setOtp(e.target.value)}
style={{display:"block",marginBottom:"10px"}}
/>

<button onClick={verifyOtp}>
Verify Code
</button>
</>
)}

{step===3 && (
<>
<input
type="password"
placeholder="Enter new password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
style={{display:"block",marginBottom:"10px"}}
/>

<button onClick={resetPassword}>
Update Password Securely
</button>
</>
)}

</div>
)

}

export default ForgotPassword;