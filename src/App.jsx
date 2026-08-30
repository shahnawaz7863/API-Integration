import './App.css';
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import Navbar from './components/Navbar';
import View from './components/View';
import Register from './components/Register';
import Update from './components/Update';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {

  return (
   <>
   <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route path='/' element={<View/>}/>
    <Route path='/register' element={<Register/>}/>
    <Route path='/edit' element={<Update/>}/>
    <Route path='*' element={<>404 Not Found</>}/>
   </Routes>
   </BrowserRouter>
   </>
  )
}

export default App
