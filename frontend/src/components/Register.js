import { useState } from "react";

function Register({ setPage }) {

  const [email,setEmail]=useState("")
  const [pass,setPass]=useState("")

  const register=()=>{

    alert("Registered Successfully")
    setPage("login")

  }

  return(

    <div className="auth">

      <h2>Register</h2>

      <input
      placeholder="Email"
      onChange={(e)=>setEmail(e.target.value)}
      />

      <input
      type="password"
      placeholder="Password"
      onChange={(e)=>setPass(e.target.value)}
      />

      <button onClick={register}>
        Register
      </button>

    </div>

  )

}

export default Register