import React, { useState } from 'react'

function Register() {
  return (

    let [formData,setForm]=useState({
        Name:"",
        Email:""
    })

    <div>
      <form onSubmit={handleSubmit}>
        <input type="text"
        placeholder='Enter Name' />


        <input type="email"
        placeholder='Enter Email' />

        <input type="Password"
        placeholder='Enter Password' />

        <button>Register</button>
      </form>  
    </div>
  )
}

export default Register
