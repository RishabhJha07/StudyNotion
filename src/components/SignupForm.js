import React, { useState } from 'react'
import {AiOutlineEye,AiOutlineEyeInvisible} from "react-icons/ai"
import toast from 'react-hot-toast';
import {useNavigate} from 'react-router-dom';

const Signupform = ({setisLoggedIn}) => {
    const navigate=useNavigate();
    const [formData,setFormData]=useState({
        firstName:"",
        lastName:"",
        email:"",
        password:"",
        confirmPassword:""
    });

    const [accountType,setAccountType]=useState("student");
    const [showPassword,setShowPassword]=useState(false);
    const [showPassword1,setShowPassword1]=useState(false);


    function changeHandler(event){
        setFormData((prevData)=>({...prevData,[event.target.name]:event.target.value}))
    }

    function submitHandler(event) {
  event.preventDefault();
  if (formData.password !== formData.confirmPassword) {
    toast.error("Passwords do not match");
    return;
  }

  setisLoggedIn(true);
  toast.success("Account Created");
  const accountData = {
    ...formData
  }
  console.log(accountData);
  navigate("/dashboard");
}

  return (
    <div>
        <div className='flex bg-gray-800 gap-x-1 my-6 rounded-full max-w-max'>
            <button className={`${accountType==="student"?"bg-gray-900 text-gray-100":"bg-transparent text-gray-200"} py-2 px-5 m-1 rounded-full transition-all duration-200`}
            onClick={()=>setAccountType("student")}>
            Student
            </button>
            <button className={`${accountType==="instructor"?"bg-gray-900 text-gray-100":"bg-transparent text-gray-200"} py-2 px-5 m-1 rounded-full transition-all duration-200`}
            onClick={()=>setAccountType("instructor")}>Instructor</button>
        </div>
        <form onSubmit={submitHandler} className='flex flex-col w-full gap-y-4 mt-6'>

            <div className="flex gap-x-4 mt-3">
                <label>
                    <p className='text-[0.875rem] text-gray-50 mb-1 leading-[1.375rem]'>First Name<sup className='text-pink-200'>*</sup></p>
                    <input required type='text' name='firstName' onChange={changeHandler} placeholder='Enter first name' value={formData.firstName}
                        className='bg-gray-800 rounded-[0.5rem] text-gray-50 w-full p-[12px] border-b-2 border-gray-500 border-solid'
                    />
                </label>
                <label>
                    <p className='text-[0.875rem] text-gray-50 mb-1 leading-[1.375rem]'>Last Name<sup className='text-pink-200'>*</sup></p>
                    <input required type='text' name='lastName' onChange={changeHandler} placeholder='Enter last name' value={formData.lastName}
                        className='bg-gray-800 rounded-[0.5rem] text-gray-50 w-full p-[12px] border-b-2 border-gray-500 border-solid'
                    />
                </label>
            </div>

            <div className='mt-3'>
                <label>
                <p className='text-[0.875rem] text-gray-50 mb-1 leading-[1.375rem]'>Email<sup className='text-pink-200'>*</sup></p>
                <input required type='email' name='email' onChange={changeHandler} placeholder='Enter Email Address' value={formData.email}
                    className='bg-gray-800 rounded-[0.5rem] text-gray-50 w-full p-[12px] border-b-2 border-gray-500 border-solid'
                />
                </label>
            </div>

            <div className="flex gap-x-4 mt-3">
                <label className='w-full relative'>
                    <p className='text-[0.875rem] text-gray-50 mb-1 leading-[1.375rem]'>Create Password<sup className='text-pink-200'>*</sup></p>
                    <input required type={showPassword ? ('text'):('password')} name='password' onChange={changeHandler} placeholder='Enter Password' value={formData.password}
                        className='bg-gray-800 rounded-[0.5rem] text-gray-50 w-full p-[12px] border-b-2 border-gray-500 border-solid'
                    />
                    <span onClick={()=>setShowPassword((prev)=>!prev)} className='absolute right-3 top-[38px] cursor-pointer '>
                        {showPassword ? (<AiOutlineEyeInvisible fontSize={24} fill='#AFB2BF'/>):(<AiOutlineEye fontSize={24} fill='#AFB2BF'/>)}
                    </span>
                </label>
                <label className='w-full relative'>
                    <p className='text-[0.875rem] text-gray-50 mb-1 leading-[1.375rem]'>Confirm Password<sup className='text-pink-200'>*</sup></p>
                    <input required type={showPassword1 ? ('text'):('password')} name='confirmPassword' onChange={changeHandler} placeholder='Confirm Password' value={formData.confirmPassword}
                        className='bg-gray-800 rounded-[0.5rem] text-gray-50 w-full p-[12px] border-b-2 border-gray-500 border-solid'/>
                    <span onClick={()=>setShowPassword1((prev)=>!prev)} className='absolute right-3 top-[38px] cursor-pointer'>
                        {showPassword1 ? (<AiOutlineEyeInvisible fontSize={24} fill='#AFB2BF'/>):(<AiOutlineEye fontSize={24} fill='#AFB2BF'/>)}
                    </span>
                </label>
            </div>

            <button className='bg-yellow-500 rounded-[8px] font-medium text-black py-[8px] px-[12px] mt-6'>Create Account</button>
        </form>
    </div>
  )
}
export default Signupform;