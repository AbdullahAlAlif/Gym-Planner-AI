import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import  Home from './pages/Home';
import Auth from './pages/Auth';
import  Account from './pages/Account';
import Profile from './pages/Profile';
import  Onboarding from './pages/Onboarding';
import Navbar from './components/layout/Navbar';


const App = () => {
  return <BrowserRouter> 
      <div className='min-h-screen flex flex-col'>
        <Navbar />
        <main className='flex-1'>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/auth/:pathname' element={<Auth />} />
                <Route path='/account/:pathname' element={<Account />} />
                <Route path='/profile' element={<Profile />} />
                <Route path='/onboarding' element={<Onboarding />} />
                <Route path='*' element={<div>404 Not Found</div>} />
          </Routes>
        </main>
      </div>
  </BrowserRouter>;
}

export default App