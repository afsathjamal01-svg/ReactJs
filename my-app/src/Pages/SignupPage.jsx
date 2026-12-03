 import React, { useState } from "react";
  import{useNavigate} from "react-router-dom"
 import "../Styles/SignupPage.css";
 
 const SignupPage = () => {
   const navigate = useNavigate();
   const [name, setName] = useState("");
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [successMsg, setSuccessMsg] = useState("");
   const [errorMsg, setErrorMsg] = useState("");
   const [phone,setPhone] = useState("")
   const handleSignup = (e) => {
     e.preventDefault();
 
     if (!name || !email || !password) {
       setErrorMsg("All fields are required");
       setSuccessMsg("");
       return;
     }
 
     const user = {
       name,
       email,
       password,
       phone,
     };
     
     localStorage.setItem("user", JSON.stringify(user));
     setSuccessMsg("Signup Successful! Now you can login.");
     setErrorMsg("");
 
     // Clear form
     setName("");
     setEmail("");
     setPassword("");
     setTimeout(() => {
   navigate("/login");
 }, 800);
   };
    
 
   return (
     <div className="signup-wrapper">
       <div className="signup-box">
         <button className="close-icon" onClick={() => window.history.back()}>
   <i className="bi bi-x-lg"></i>
 </button>
  
         <h2 className="signup-title">Sign Up</h2>
 
         <form onSubmit={handleSignup}>
           <div className="form-group">
             <label>Name</label>
             <input
               type="text"
               placeholder="Enter name"
               value={name}
               onChange={(e) => setName(e.target.value)}
             />
           </div>
 
           <div className="form-group">
             <label>Email</label>
             <input
               type="email"
               placeholder="Enter email"
               value={email}
               onChange={(e) => setEmail(e.target.value)}
             />
           </div>
 
           <div className="form-group">
             <label>Password</label>
             <input
               type="password"
               placeholder="Enter password"
               value={password}
               onChange={(e) => setPassword(e.target.value)}
             />
           </div>
               <div className="form-group">
             <label>Mobile Number</label>
            <input 
             type="text"
              placeholder="Enter mobile number"
              value={phone}
             onChange={(e) => setPhone(e.target.value)}
             />
            </div>
    
 
 
           <button type="submit" className="signup-btn">
             Sign Up
           </button>
         </form>
 
         {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
         {successMsg && <p style={{ color: "green" }}>{successMsg}</p>}
       </div>
     </div>
   );
 };
 
 export default SignupPage;
  