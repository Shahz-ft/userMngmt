
import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-cyan-950 text-white px-6 py-8">
      <div className="max-w-7xl mx-auto flex flex-row justify-between items-center gap-4">

        <div>
          <h2 className="text-xl font-bold">
            UserHub.
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Simple and smart User management.
          </p>
        </div>

        <div className="flex gap-6 text-sm">
          <Link to="/" className="text-gray-300 hover:text-white">
            Home
          </Link>

          <Link to="/all-users" className="text-gray-300 hover:text-white">
            Users
          </Link>

          <Link to="/add-user" className="text-gray-300 hover:text-white">
            Add Users
          </Link>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-6 pt-5 text-center">
        <p className="text-gray-400 text-sm">
          © 2026 UserHub. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
