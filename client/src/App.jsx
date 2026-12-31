import React from 'react'
import Navbar from './component/Navbar'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

const App = () => {
  return (
    <>
      <ToastContainer/>
      <Navbar/>
      <Outlet/>
    </>
  )
}

export default App
