import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
  <>
   <div className="min-h-screen bg-cyan-50 flex items-center justify-center px-6 py-12">
    <div className="max-w-6xl w-full">
        <div className="bg-white rounded-3xl shadow-md p-16 text-center">
            <span className=" bg-cyan-50 text-cyan-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            Product Management System
          </span>


          <div className="flex flex-row justify-center gap-4 mt-10">

            <Link
              to="/add-user"
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-xl font-semibold transition" >
              Get Started
            </Link>

            <Link
              to="/all-users"
              className="border border-cyan-600 text-cyan-600 hover:bg-cyan-50 px-8 py-3 rounded-xl font-semibold transition">
              View All Users
            </Link>

          </div>
        </div>
    </div>
   </div>
   
  </>
  )
}

export default Home