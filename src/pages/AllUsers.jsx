import React, { useEffect, useState } from 'react'
import { deleteUser, getUsers, updateUser } from '../services/AllApi'
import { toast } from 'react-toastify';


const AllUsers = () => {
    const [users,setAllUsers]= useState([])

    const [open,setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const[selectedUser,setSelectedUser] = useState(null)

        const getAllUsers = async()=>{
        try {
            let apiResponse= await getUsers()
            if (apiResponse.status===200){
                setAllUsers(apiResponse.data.data)
            }else{
                toast.error("Something went wrong while fetching Users")
            }
        } catch (error) {
            console.log(error)
            toast.error('Failed to fetch Users')
        }
    }
    useEffect(()=>{
        getAllUsers()
    },[])

     const onDeleteClick = async(id)=>{
        try {
            let apiResponse= await deleteUser(id)
            if(apiResponse.status==204){
                toast.success('Deleted User Successfully')
                getAllUsers()
           }else{
            toast.error('Failed to Delete ')
            }
        } catch (error) {
            console.log(error)
            toast.error('Failed to Delete User')
        }
    }
    const onEditClick = (user)=>{
        setSelectedUser(user)
        handleOpen()
    }
 const onUpdateClick = async()=>{
    try {
        let apiResponse = await updateUser(selectedUser.id,selectedUser)
        if(apiResponse.status=== 200){
        toast.success('User updated successfully')
            handleClose()
            getAllUsers()
        }else{
            toast.error('something went wrong while editing')
        }
    } catch (error) {
        console.log(error)
        toast.error('something went wrong while editing')
    }
 }

  return (
    <>
        <div className='min-h-screen bg-cyan-50 px-6 py-12'>
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            All Users
          </h1>
          <p className="text-gray-500 mt-2">
            Explore and manage your Users.
          </p>

          <div className="grid grid-cols-3 gap-6">
            {
                users.map((eachItem)=>(
                    <div key={eachItem.id} className='bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition'>
                <div className=' bg-gray-50 h-56 flex items-center justify-center p-5'>
                <img src= {eachItem.avatar} alt="" className="h-full w-full object-contain" />
            </div>
            <div className="p-5">
                <h1 className='text-lg font-bold text-gray-800 mt-4'>
                   {eachItem.first_name} {eachItem.last_name}
                </h1>
            </div>
            <div className='text-gray-500 text-sm  px-5 mb-2'>
               {eachItem.email}
            </div>
             <div className="flex gap-2 px-5 mb-5">
                  <button onClick={() => onEditClick(eachItem)} className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg text-sm">
                    Edit
                  </button>
                  <button onClick={()=> onDeleteClick(eachItem.id)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm">
                    Delete
                  </button>
                </div>
            </div>
                ))
            }
           
            
          </div>
        </div>
            </div>

        </div>
        {open && selectedUser && (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">

        <div className="bg-white p-6 rounded-xl w-full max-w-lg">

            <h2 className="text-2xl font-bold mb-5">Edit User</h2>

            <div className="space-y-4">

                <input
                    type="text"
                    placeholder="First Name"
                    value={selectedUser.first_name}
                    onChange={(e) => setSelectedUser({
                        ...selectedUser,
                        first_name: e.target.value
                    })}
                    className="w-full border rounded-lg p-3"
                />

                <input
                    type="text"
                    placeholder="Last Name"
                    value={selectedUser.last_name}
                    onChange={(e) => setSelectedUser({
                        ...selectedUser,
                        last_name: e.target.value
                    })}
                    className="w-full border rounded-lg p-3"
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={selectedUser.email}
                    onChange={(e) => setSelectedUser({
                        ...selectedUser,
                        email: e.target.value
                    })}
                    className="w-full border rounded-lg p-3"
                />

                <input
                    type="text"
                    placeholder="Image URL"
                    value={selectedUser.avatar}
                    onChange={(e) => setSelectedUser({
                        ...selectedUser,
                        avatar: e.target.value
                    })}
                    className="w-full border rounded-lg p-3"
                />

            </div>

            <div className="flex justify-end gap-3 mt-6">

                <button
                    onClick={onUpdateClick}
                    className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg"
                >
                    Update
                </button>

                <button
                    onClick={handleClose}
                    className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
                >
                    Cancel
                </button>

            </div>

        </div>
    </div>
)}
    </>
  )
}

export default AllUsers