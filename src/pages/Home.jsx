import React, { useContext, useEffect, useState } from 'react'
import { allstudents } from '../data/StuentsData'
import { useNavigate } from 'react-router-dom';
import { formcontext } from '../context/Formcontext';

const Home = () => {
    const [students,setStudents]=useState(allstudents);
    const navigate=useNavigate()
    const {update,setUpdate}=useContext(formcontext)
    useEffect(()=>{

      if(update){
        setStudents(update)
      }
    },[students])

    console.log();
    
  return (
    <div>

    <div className='grid-cols-2 border place-items-center sm:flex justify-between md:h-25'>
      <div className='text-3xl font-bold text-white ml-3'>
        Students portal
      </div>
      <div >
        <button className='px-2 py-1.5 rounded-md mt-5 bg-green-500 font-bold text-white text-sm cursor-pointer md:mr-20' onClick={()=>navigate('addnewstudent')}>➕Add new student</button>
      </div>
    </div>
    <div>
        {
            students.map((student)=>(
                <div className='md:flex justify-center' key={student.id}>
                    <div className=' rounded-xl px-2 m-5 bg-gray-100 shadow-2xl md:w-5xl min-h-55 md:pl-10'>
                       <div className="w-12 sm:w-12 mt-5 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center text-xl font-bold">{student.name.charAt(0)}</div>
                        <p className='text-xl font-bold'>{student.name}</p>
                        <p className='text-xl font-bold'>{student.email}</p>
                       
                        <div className='flex gap-5 justify-center mt-5 sm:flex md:mt-10'>
                            <button className='rounded-md bg-green-500 px-4 py-1.5 w-20 md:w-full cursor-pointer'onClick={()=>navigate(`${student.id}`)}>View</button>
                            <button className=' rounded-md bg-yellow-500 px-4 py-1.5 w-20 md:w-full cursor-pointer'>Edit</button>
                            <button className=' rounded-md bg-red-500 px-4 py-1.5 w-20 md:w-full cursor-pointer'>Delete</button>
                        </div>
                     
                    </div>
                   
                </div>
            ))
        }
    </div>
    </div>
  )
}

export default Home
