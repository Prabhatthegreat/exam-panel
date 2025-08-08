import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import About from './components/About';
import Home from './admin/Home';
import Create from './admin/Create';
import View from './admin/View';

function App() { 
  return (
    <>
     <Router>
      <Routes>
        <Route path='/' element={<Navbar />}></Route>
        <Route path='/About' element={<About />}></Route>
        <Route path='/admin' element={<Home />}></Route>
        <Route path='/admin/Create' element={<Create />}></Route>
        <Route path='/admin/View' element={<View />}></Route>
      </Routes>
     </Router>
    </>
  )
}

export default App
