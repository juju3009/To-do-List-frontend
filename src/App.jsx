import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './user/pages/Home'
import AdminDashboard from './Admin/pages/AdminDashboard'
import Auth from './Admin/pages/Auth'

function App() {
 

  return (
    <>
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='admin-dashboard' element={<AdminDashboard/>}/>
  <Route path='/login' element={<Auth/>}/>
  <Route path='/register' element={<Auth register/>}/>
</Routes>
    </>
  )
}

export default App
