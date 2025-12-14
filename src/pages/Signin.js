import React from 'react'
import Template from '../components/Template';
import signupImg from '../assets/signup.png'

const Signin = ({setisLoggedIn}) => {
  
  return (
    <div className='h-full overflow-x-hidden bg-gray-950'>
      <Template
    title="Join the millions learning to code with StudyNotion for free"
    desc1="Build skills for today, tomorrow, and beyond."
    desc2="Education to future-proof your career."
    image={signupImg}
    formType='signin'
    setisLoggedIn={setisLoggedIn}
  />
    </div>

  )
}
export default Signin;