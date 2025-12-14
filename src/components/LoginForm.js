import React, { useState } from 'react'
import toast from 'react-hot-toast';
import {AiOutlineEye,AiOutlineEyeInvisible} from "react-icons/ai"
import {Link, useNavigate} from 'react-router-dom';

const LoginForm = ({setisLoggedIn})=> {
  const navigate=useNavigate();
  const [formData,setFormData]=useState({email:"",password:""})
  const [showPassword,setShowPassword]=useState(false);

  function changeHandler(event){
    setFormData((prevData)=>({...prevData,[event.target.name]:event.target.value}))
  }

  function submitHandler(event){
    event.preventDefault();
    setisLoggedIn(true);
    toast.success("Logged In");
    navigate("/dashboard");
  }
  return (
    <form onSubmit={submitHandler} className='flex flex-col w-full gap-y-4 mt-6'>
        <label className='w-full'>
            <p className='text-[0.875rem] text-gray-50 mb-1 leading-[1.375rem]'>
                Email Address<sup className='text-pink-200'>*</sup>
            </p>
            <input required type='email' value={formData.email} onChange={changeHandler} placeholder='Enter email address' name='email'
            className='bg-gray-800 rounded-[0.5rem] text-gray-50 w-full p-[12px] border-b-2 border-gray-500 border-solid'></input>
        </label>
        <label className='w-full relative'>
            <p className='text-[0.875rem] text-gray-50 mb-1 leading-[1.375rem]'>
                Password<sup className='text-pink-200'>*</sup>
            </p>
            <input required type={showPassword ? ('text'):('password')} value={formData.password} onChange={changeHandler} placeholder='Enter Password' name='password'
            className='bg-gray-800 rounded-[0.5rem] text-gray-50 w-full p-[12px] border-b-2 border-gray-500 border-solid'></input>
            <span onClick={()=>setShowPassword((prev)=>!prev)} className='absolute right-3 top-[38px] cursor-pointer '>
            {showPassword ? (<AiOutlineEyeInvisible fontSize={24} fill='#AFB2BF'/>):(<AiOutlineEye fontSize={24} fill='#AFB2BF'/>)}
            </span>
            <Link to='#'>
                <p className='text-xs max-w-max mt-1 text-blue-400 ml-auto'>Forgot Password</p>
            </Link>
        </label>

        <button className='bg-yellow-500 rounded-[8px] font-medium text-black py-[8px] px-[12px] mt-6'>Sign In</button>
    </form>
  )
}

export default LoginForm;