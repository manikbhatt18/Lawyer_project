import React from 'react';
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/common/Navbar';
import Home from './pages/Home';

function App() {

  return (
    <>
      <Navbar />


      <Routes>
        {/* Define your routes here */}

        <Route path='/' element={<Home />} />
      </Routes>
    
    </>
  )
}

export default App