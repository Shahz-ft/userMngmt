import { Navbar, NavbarBrand } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <>
    <Navbar fluid  className=' bg-cyan-950'>
      <NavbarBrand as={Link} to="/" className='flex items-center' href="https://flowbite-react.com">
        <img src="https://www.admitek.com/wp-content/uploads/2017/04/User.png" className="ml-9 w-25 p-3 h-20 " alt=" Logo" />
        <span className="self-center whitespace-nowrap text-2xl mr-10 font-semibold dark:text-white">UserHub.</span>
       </NavbarBrand>
    </Navbar>
    </>
  )
}

export default Header