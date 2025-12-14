import React from 'react'
import frameImage from '../assets/frame.png'
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import { FcGoogle } from "react-icons/fc";

const Template = ({title,desc1,desc2,image,formType,setisLoggedIn}) => {
  return (
    <div className='flex justify-between w-11/12 max-w-[1160px] mx-auto gap-y-0 gap-x-12 py-12 my-[9px]'>
        <div className='w-11/12 max-w-[450px]'>
            <h1 className='text-gray-100 font-semibold text-[1.875rem] leading-[2.375rem]'>{title}</h1>
            <div className='text-[1.125rem] leading-[1.625rem] mt-4'>
                <span className='text-gray-400'>{desc1}</span><br></br>
                <span className='text-blue-400 italic'>{desc2}</span>
                {formType==='signin'?(<SignupForm setisLoggedIn={setisLoggedIn}></SignupForm>):(<LoginForm setisLoggedIn={setisLoggedIn}></LoginForm>)}
                <div className='flex my-4 gap-x-2 w-full items-center'>
                    <div className='h-[1px] bg-gray-700 w-full'></div>
                    <p className='text-gray-700 font-medium leading-[1.375rem]'>OR</p>
                    <div className='h-[1px] bg-gray-700 w-full'></div>
                </div>
                <button className='w-full flex justify-center items-center rouded-[8px] font-medium text-gray-400 border border-gray-700 px-[12px] gap-x-2 mt-6 py-[8px]'>
                <FcGoogle/>
                <p>Sign in with Google</p>
                </button>
            </div>
        </div>
        <div className='relative w-11/12 max-w-[450px]'>
            <img src={frameImage} alt='Pattern' width={558} height={504} loading='lazy'/>
            <img src={image} alt='Pattern' width={558} height={490} loading='lazy' className='absolute -top-4 right-4'/>
        </div>
    </div>
  )
}
export default Template;