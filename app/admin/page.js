'use client';
import { useState } from "react";
export default function Admin(){
  const [token,setToken]=useState('');
  async function login(e){
    e.preventDefault();
    const res=await fetch('/api/admin/login',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        username:e.target.username.value,
        password:e.target.password.value
      })
    });
    const data=await res.json();
    setToken(data.token);
    alert('Logged In');
  }
  return(
    <div style={{padding:40}}>
      <h2>Admin Login</h2>
      <form onSubmit={login}>
        <input name="username" placeholder="Username" required/><br/><br/>
        <input type="password" name="password" placeholder="Password" required/><br/><br/>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
