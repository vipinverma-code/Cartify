
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Products from './Products';
import About from './About';
import Contact from './Contact';
import Cart from './Cart';
import Navbar from '../components/Navbar';

const App = () => {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}> </Route>
      <Route path="/products" element={<Products/>}></Route>
      <Route path='/about' element={<About/>}></Route>
      <Route path="/contact" element={<Contact/>}></Route>
      <Route path="/cart" element={<Cart/>}></Route>
    </Routes>
    </BrowserRouter>
  )
}
export default App;

