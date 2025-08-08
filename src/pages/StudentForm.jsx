import React, { useEffect, useState } from 'react'
import { UserRoundCheck, Mail, GraduationCap,Save,X } from "lucide-react";
import { allstudents } from '../data/StuentsData';
import { useNavigate } from 'react-router-dom';
const StudentForm = () => {
  const [editstudent,setEditstudent]=useState(null)
  const navigate=useNavigate()
  console.log(editstudent);
 
  
  const handleadd=()=>{
    const idgenerator=Math.max(...allstudents.map(s=>s.id))+1;
    const newlist={...editstudent,id:idgenerator}
    allstudents.push(newlist)

    if(editstudent){
      navigate('/')
    }
    
  }
  return (
    <div className='flex justify-center'>
    
     <div className="border border-red-500 m-2 rounded bg-gray-300 p-4 md:w-5/6 h-screen">
      <div className='flex justify-center'>
<p className='font-bold text-2xl bg-green-400 rounded w-fit p-5'>Add Student Details</p>
      </div>
          <div className="grid grid-rows-1 place-items-center">

            <form
              onSubmit={(e) => {
                e.preventDefault();
               
              }}
              className="md:w-4/5"
            >
              <div className="mb-4">
                <label>
                  <span className="mb-2 text-gray-500 text-base flex items-center md:text-lg font-medium md:mb-2">
                    <UserRoundCheck size={30} className="text-blue-500 mr-2" />
                    Full Name
                  </span>
                </label>
                <input
                  type="text"
               
                  onChange={(e) =>
                    setEditstudent({ ...editstudent, name:e.target.value })
                  }
                  className="border-2 border-gray-500 rounded-xl outline-0 px-3 py-2 w-75 md:w-full"
                />
              </div>
              <div className="mb-4">
                <label>
                  <span className="mb-1 flex items-center text-gray-500 text-base md:text-lg font-medium md:mb-2">
                    <Mail size={32} className="text-green-500 mr-2" />
                    Email Address
                  </span>
                </label>
                <input
                  type="text"
             
                  onChange={(e) =>
                    setEditstudent({ ...editstudent, email: e.target.value })
                  }
                  className="border-2 border-gray-500 rounded-xl outline-0 px-3 py-2 w-75 md:w-full"
                />
              </div>
              <div className="mb-4">
                <label>
                  <span className="mb-1 flex items-center text-gray-500 text-base md:text-lg font-medium md:mb-2">
                    🎂Age
                  </span>
                </label>
                <input
                  type="text"
               
                  onChange={(e) =>
                    setEditstudent({ ...editstudent, age: e.target.value })
                  }
                  className="border-2 border-gray-500 rounded-xl outline-0 px-3 py-2 w-75 md:w-full"
                />
              </div>
              <div className="mb-4">
                <label>
                  <span className="mb-1 flex items-center text-gray-500 text-base md:text-lg font-medium md:mb-2">
                    <GraduationCap size={32} className="text-black" />
                    Course
                  </span>
                </label>
                <input
                  type="text"
               
                  onChange={(e) =>
                    setEditstudent({ ...editstudent, course: e.target.value })
                  }
                  className="border-2 border-gray-500 rounded-xl outline-0 px-3 py-2 w-75 md:w-full"
                />
              </div>
              <div className="mb-4">
                <label>
                  <span className="mb-1 flex items-center text-gray-500 text-base md:text-lg font-medium md:mb-2">
                    📆Year
                  </span>
                </label>
                <input
                  type="text"
    
                  onChange={(e) =>
                    setEditstudent({ ...editstudent, year: e.target.value })
                  }
                  className="border-2 border-gray-500 rounded-xl outline-0 px-3 py-2 w-75 md:w-full"
                />
              </div>
              <div className="flex">
                <button
                  type="submit"
                  className="px-3 py-3 bg-blue-500 rounded font-bold text-2xl shadow-2xl w-1/2 m-2 cursor-pointer flex items-center justify-center" onClick={handleadd}
                 
                  >
              <Save size={30} className="text-gray-400 mr-2"/>
                  Add
                </button>
                <button
                  type="submit"
                  className="px-3 py-2 font-bold text-2xl bg-gray-500 rounded shadow-2xl w-1/2 m-2 cursor-pointer flex items-center justify-center" 
               onClick={()=>navigate('/')} ><X size={30} className="text-gray-400 mr-2"/>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      
    </div>
  )
}

export default StudentForm
