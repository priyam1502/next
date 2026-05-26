
"use client";

import { useState } from "react";


export default function Home() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function registerUser() {

    const res = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        password
      })
    });

    const data = await res.json();

    setMessage(data.message);
  }

  async function loginUser() {

    const res = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })
    });

    const data = await res.json();

    if(data.token){
      localStorage.setItem("token", data.token);
    }

    setMessage(data.message);
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Login System</h1>

        <input
          type="text"
          placeholder="Name"
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={registerUser}>
          Register
        </button>

        <button onClick={loginUser}>
          Login
        </button>

        <p>{message}</p>
      </div>
    </div>
  );
}
