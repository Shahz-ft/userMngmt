

import './App.css'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'
import { Bounce, ToastContainer } from 'react-toastify'
import AddUsers from './pages/AddUsers'
import AllUsers from './pages/AllUsers'
import Home from './pages/Home'
import Footer from './components/Footer'

function App() {
 

  return (
   <>
   <Header />
   <Routes>
    <Route path='/' element={<Home />} />
    <Route path='/add-user' element={<AddUsers />} />
    <Route path='/all-users' element={<AllUsers />} />
   </Routes>
   <Footer /> 
    <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
   </>
  )
}

export default App
