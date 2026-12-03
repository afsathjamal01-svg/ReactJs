 import React,{useState} from "react";
 import {Link, useNavigate} from "react-router-dom"
 import "../Styles/LoginPage.css";   // <-- create this css file
 
 const LoginPage = () => {
   const navigate = useNavigate();
   const [email,setEmail] = useState("");
   const [password,setPassword] = useState("");
   const [errormsg,setErrorMsg] = useState("");
   const [successmsg,setSuccessMsg] = useState("");
 
 
   const handleLogin = (e) => {
     e.preventDefault();
 
     const savedUser = JSON.parse(localStorage.getItem("user"));
 
     if(!savedUser){
       setErrorMsg("No account  found,please sign up first.");
       return;
     }
     if(email === savedUser.email && password === savedUser.password){
       setSuccessMsg("Login Successful!");
       setErrorMsg("");
 
       setTimeout(() => {
          window.location.href="/account"
       },1000);
     }else{
       setErrorMsg("Invalid email or password");
       setSuccessMsg("")
     }
   }
   return(
     <div className="login-wrapper">
       <div className="login-box">
        <button className="close-icon" onClick={() => window.history.back()}>
   <i className="bi bi-x-lg"></i>
 </button>
  
 
         <h2 className="login-title">Login</h2>
 
         <form onSubmit={handleLogin}>
           <div className="form-group">
             <label>Email</label>
             <input type="email" placeholder="Enter email"
           value={email}
           onChange={(e) => setEmail(e.target.value)}/>
           </div>
 
           <div className="form-group">
             <label>Password</label>
             <input type="password" placeholder="Enter password" 
             value={password}
             onChange={(e) => setPassword(e.target.value)}/>
           </div>
 
           <button type="submit" className="login-btn">Login</button>
         </form>
           {errormsg && <p style={{color:"red",marginTop:10}}>{errormsg}</p>}
           {successmsg && <p style={{color:"green",marginTop:10}}>{successmsg}</p>}
 
         <p className="no-account">
           Don't have an account? <Link to="/signup">Sign Up</Link>
         </p>
       </div>
     </div>
   );
 };
 
 export default LoginPage;
 