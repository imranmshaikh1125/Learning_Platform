import React from 'react'
import '../App.css'
const Navbar = () => {
  return (
   <div className="min-h-screen bg-linear-to-br from-[#2b3054] via-[#4a2b78] to-[#5e2a84]">
     <nav className='flex items-center justify-between text-xl p-5 shadow-md'>
      <h2 className="flex text-white gap-5 font-bold text-4xl px-10">🎓 <h1>LearnPro</h1></h2>

      <div class="nav-links">
        <a href="#home" class="active">
                Home
            </a>

            <a href="#courses">
                Courses
            </a>

            <a href="#about">
                About Us
            </a>

            <a href="#contact">
                Contact
            </a>
      </div>
      </nav>
      <>
            <div className="flex flex-col items-center justify-center text-center font-bold "> 
            <h1 className="text-4xl md:text-7xl text-purple-200  mt-30">
                Welcome to
            </h1>
            
            <h2  class="hero-content" >
                LearnPro 🎓
            </h2>
            
            <p className="text-6xl text-purple-200 mb-2" >
                Let's Start Your Learning Journey! 🚀
            </p>
            </div>
            </>


</div>
  )
}

export default Navbar