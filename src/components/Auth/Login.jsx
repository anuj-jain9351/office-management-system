import React, { useState } from 'react'

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    handleLogin(email, password)

    setEmail('')
    setPassword('')
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      
      {/* Card */}
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-80">
        
        {/* Title */}
        <h2 className="text-white text-3xl font-bold text-center bg-gray-800 mb-6">
          Login
        </h2>

        {/* Form */}
        <form onSubmit={onSubmit} className="flex flex-col gap-4  bg-gray-800">

          {/* Email */}
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className=" p-3 rounded-lg bg-transparent border border-green-400 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded-lg bg-transparent border  border-green-400 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          {/* Button */}
          <button 
            type="submit"
            className="bg-green-400 hover:bg-green-500 text-black font-bold py-2 rounded-lg transition duration-300"
          >
            Log In
          </button>

        </form>
      </div>
    </div>
  )
}

export default Login