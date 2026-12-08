import React, { useState } from 'react'
import { addUser } from '../services/AllApi'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const AddUsers = () => {

    const navigate = useNavigate()
    const [userData,setUserData] = useState({
     email: "",
      first_name: "",
      last_name: "",
      avatar: ""
    })

    const onAddClick = async()=>{
        try {
            let apiResponse = await addUser(userData)
            console.log(apiResponse)
            if(apiResponse.status === 201){
                toast.success('User added successfully!')
                navigate('/all-users')
            }else{
                toast.error('somthing went wrong while adding data')
            }
        } catch (error) {
            console.log(error)
            toast.error('failed to add DATA')
        }
    }
  return (
  <>
    <div className="min-h-screen bg-cyan-50 px-6 py-12">
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">Add New User</h1>
        <p className="text-gray-500 text-center mb-8">Enter the User details below</p>

       <div className='space-y-5'>
        <div>
            <label className="block text-gray-700 font-medium mb-2"> First Name *</label>
            <input
              type="text"
              value={userData.first_name}
              onChange={(e) => setUserData({...userData,first_name: e.target.value})}
              placeholder="Enter the First name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400"
            />
           </div>
        <div>
            <label className="block text-gray-700 font-medium mb-2"> Last Name *</label>
            <input 
            type="text"
            value={userData.last_name} 
            onChange={(e)=>setUserData({...userData, last_name: e.target.value})} 
             placeholder='Enter the Last Name' className='w-full outline-none focus:ring-2 focus:ring-cyan-400 border border-gray-300 rounded-lg px-4 py-3'/>
        </div>
        <div>
            <label className="block text-gray-700 font-medium mb-2"> Email id *</label>
            <input  type="text"
            value={userData.email} 
            onChange={(e)=>setUserData({...userData, email: e.target.value})} 
             placeholder='Enter Email' className='w-full outline-none focus:ring-2 focus:ring-cyan-400 border border-gray-300 rounded-lg px-4 py-3'/>
        </div>
        <div>
            <label className="block text-gray-700 font-medium mb-2"> Image Url</label>
            <input  type="text"
            value={userData.avatar} 
            onChange={(e)=>setUserData({...userData, avatar: e.target.value})} 
             placeholder='Add Image URL' className='w-full outline-none focus:ring-2 focus:ring-cyan-400 border border-gray-300 rounded-lg px-4 py-3'/>
        </div>

            <div className="flex gap-4 pt-3">
            <button onClick={onAddClick} className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-lg font-semibold transition">
              Add User
            </button>

            <button onClick={() => navigate('/all-Users')} className="flex-1 border border-gray-300 hover:bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold transition">
              Cancel
            </button>

          </div>


       </div>

           </div>
            </div>


  </>
  )
}

export default AddUsers