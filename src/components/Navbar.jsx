import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const Navigate=useNavigate()
  return (
    <nav className="bg-black text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="text-2xl font-bold">
          MyLogo
        </div>
        <ul className="hidden md:flex space-x-8">
          <li className="hover:text-gray-300 cursor-pointer">Home</li>
          <li className="hover:text-gray-300 cursor-pointer">About</li>
          <li className="hover:text-gray-300 cursor-pointer">Services</li>
          <li className="hover:text-gray-300 cursor-pointer">Contact</li>
        </ul>
        <button className="hidden md:block bg-white text-blue-800 px-4 py-2 rounded-md font-semibold hover:bg-gray-200 transition-transform duration-300 hover:scale-90" onClick={()=>Navigate('/User')}>
          user
        </button>
        <button className="hidden md:block bg-white text-blue-800 px-4 py-2 rounded-md font-semibold hover:bg-gray-200 transition-transform duration-300 hover:scale-90" onClick={()=>Navigate('/Admin')}>
          admin
        </button>
      </div>
    </nav>
  )
}

export default Navbar