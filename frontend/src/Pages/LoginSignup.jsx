import React, { useState } from 'react';
import './CSS/LoginSignup.css'

const LoginSignup = () => {

const [state,setState]= useState("Login")
const [formData,setFormdata]= useState({
  username:"",
  password:"",
  email:""
})
const changeHandler=(e)=>{
  setFormdata({...formData,[e.target.name]:e.target.value})
}

const login=async()=>{
  console.log("Login Function Executed",formData)

  let responseData;
  await fetch('http://localhost:4000/login',{
    method:'POST',
    headers:{
      Accept:'application/json',
      'Content-Type':'application/json'
    },
    body:JSON.stringify(formData),
  }).then((response)=>response.json()).then((data)=>responseData=data)
  
  if(responseData.success){
    localStorage.setItem('auth-token',responseData.token);
    window.location.replace("/");
  }
  else{
    alert(responseData.errors)
  }

}
const signup=async()=>{
  console.log("Signup Function Executed",formData)
  
  let responseData;
  await fetch('http://localhost:4000/signup',{
    method:'POST',
    headers:{
      Accept:'application/json',
      'Content-Type':'application/json'
    },
    body:JSON.stringify(formData),
  }).then((response)=>response.json()).then((data)=>responseData=data)
  
  if(responseData.success){
    localStorage.setItem('auth-token',responseData.token);
    window.location.replace("/");
  }
  else{
    alert(responseData.errors)
  }
}

  return (
    <div className='loginsignup'>
        <div className="loginsignup_container">
           <h1>{state}</h1>
           <div className="loginsignup_fields">
           {state==="Sign Up"?<input type="text" name="username" value={formData.username} onChange={changeHandler} id="name" placeholder='Enter Your Name' />:<></>}
            <input name="email" value={formData.email} onChange={changeHandler} type="email" id="email" placeholder='Email Address' />
            <input name="password" value={formData.password} onChange={changeHandler} type="password" id="pswd" placeholder='Password' />
           </div>
           <button onClick={()=>{state==="Login"?login():signup()}}>Continue</button>
           {state==="Sign Up"
            ?<p className='loginsignup_login'>Already have an account?<span onClick={()=>{setState("Login")}}> Login Here</span></p>
            :<p className='loginsignup_login'>Create an account?<span onClick={()=>{setState("Sign Up")}}> Click Here</span></p>}
           
           <div className="loginsignup_agree">
            <input type="checkbox" name="" id="" />
            <p>By Continuing, i agree to the terms of use & privacy policy.</p>
           </div>
        </div>
    </div>
  )
}

export default LoginSignup