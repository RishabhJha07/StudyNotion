import './App.css';
import Navbar from './components/Navbar'
import {Routes,Route} from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signin from './pages/Signin';
import Dashboard from './pages/Dashboard';
import { useState } from 'react';
import PrivateRoute from './components/PrivateRoute';

function App() {

  const[isLoggedIn,setisLoggedIn]=useState(false);

  return (
    <div className='w-screen h-screen bg-gray-950 flex flex-col'>
      <Navbar isLoggedIn={isLoggedIn} setisLoggedIn={setisLoggedIn}/>
      <Routes>
        <Route path="/" element={<Home></Home>}/>
        <Route path="/login" element={<Login setisLoggedIn={setisLoggedIn}></Login>}/>
        <Route path="/signin" element={<Signin setisLoggedIn={setisLoggedIn} ></Signin>}/>
        <Route path="/dashboard" element={<PrivateRoute isLoggedIn = {isLoggedIn}><Dashboard></Dashboard></PrivateRoute>}/>
      </Routes>


    </div>
  );
}

export default App;
