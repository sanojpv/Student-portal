import { GraduationCap } from 'lucide-react'
import React from 'react'

const Navbar = () => {
  return (
    <nav>

    <div className='flex flex-wrap items-center justify-between bg-black min-h-22'> 
       <div className='text-xl md:text-3xl font-extrabold text-white ml-4 flex items-center '>
        <GraduationCap size={40}/>
        EDU PORTAL
       <span className='rounded-xl py-1 px-3 bg-purple-200/25 text-sm text-gray-400 ml-2 '>pro</span>
       </div>
       {/* <div className=' sm:mr-2 text-sm md:text-white md:mr-4 border-0 rounded-xl px-2 py-2 bg-purple-200/25'>
         📚 Student Dashboard
       </div> */}
    </div>
    </nav>
  )
}

export default Navbar
