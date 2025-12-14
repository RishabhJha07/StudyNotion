import React from 'react'
import Logo from '../assets/Logo.svg';
import {Link} from 'react-router-dom';
import { toast } from "react-hot-toast";
const Navbar = (props) => {

  let isLoggedIn=props.isLoggedIn;
  let setisLoggedIn=props.setisLoggedIn;  
    

  return (
    <div className='flex justify-between items-center w-11/12 max-w-[1160px] py-4 mx-auto'>
        <Link to="/">
            <img src={Logo} alt='Logo' width={160} height={32} loading='lazy'></img>
        </Link>
        <nav>
            <ul className='flex gap-x-6 text-gray-100'>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/">About</Link>
                </li>
                <li>
                    <Link to="/">Contact</Link>
                </li>
            </ul>
        </nav>

        <div className='flex items-center gap-x-4'>
            { !isLoggedIn &&
                <Link to="/login">
                    <button className='bg-gray-800 text-gray-100 py-[8px] px-[12px] rounded-[8px] border border-gray-700'>Login</button>
                </Link>
            }
            { !isLoggedIn &&
                <Link to="/signin">
                    <button className='bg-gray-800 text-gray-100 py-[8px] px-[12px] rounded-[8px] border border-gray-700'>Sign up</button>
                </Link>
            }
            { isLoggedIn &&
                <Link to="/">
                    <button onClick={()=>{setisLoggedIn(false);toast.success("Logged Out")}} className='bg-gray-800 text-gray-100 py-[8px] px-[12px] rounded-[8px] border border-gray-700'>Log Out</button>
                </Link>
            }
            { isLoggedIn &&
                <Link to="/dashboard">
                    <button className='bg-gray-800 text-gray-100 py-[8px] px-[12px] rounded-[8px] border border-gray-700'>Dashboard</button>
                </Link>
            }
        </div>
    </div>
  )
}
export default Navbar;