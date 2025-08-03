import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { allstudents } from "../data/StuentsData";
import { UserRoundCheck ,Mail,GraduationCap} from 'lucide-react';

const SingleStudent = () => {
  const { id } = useParams();
  console.log(id);

  const [studentdata, setStudent] = useState(allstudents);
  console.log(studentdata);

  useEffect(() => {
    const data = studentdata.find((stdnt) => stdnt.id == id);
    setStudent(data);
    console.log(data);
  }, [id]);

  return (
    <div>
      <div className="m-5">
        <Link to="/" className="border rounded-md px-2 py-1.5 bg-white ml-5 text-xl text-violet-500">
         ← Back to list
        </Link>
      </div>

      <div className="border border-white m-2 rounded bg-gray-300 p-4 ">
        <div className="grid grid-rows-5 place-items-center">
        <div className="rounded-xl px-5 py-4 w-full bg-white shadow-xl text-sm md:w-3/4 mb-4">
          <span className="mb-1 text-gray-500 text-base flex items-center md:text-lg font-medium md:mb-2"> <UserRoundCheck size={30} strokeWidth={2}  className="text-blue-500 mr-2" />Full Name</span>
          <p className="text-xl md:text-2xl text-gray-800 font-bold">{studentdata.name}</p>
        </div>
          <div className="rounded-xl px-5 py-4 w-full bg-white shadow-xl text-sm md:w-3/4 mb-4">
            <span className="mb-1 flex items-center text-gray-500 text-base md:text-lg font-medium md:mb-2"><Mail size={32} className="text-green-500 mr-2"/>Email Address</span>
          <p className="text-xl md:text-2xl text-gray-800 font-bold">{studentdata.email}</p>
          </div>
          <div className="rounded-xl px-5 py-4 w-full bg-white shadow-xl text-sm md:w-3/4 mb-4">
            <span className="mb-1 text-gray-500 text-base md:text-lg font-medium">🎂Age</span>
          <p className="text-xl md:text-2xl text-gray-800 font-bold">{studentdata.age}</p>
          </div>
          <div className="rounded-xl px-5 py-4 w-full bg-white shadow-xl text-sm md:w-3/4 mb-4">
            <span className="mb-1 text-gray-500 text-base md:text-lg font-medium"><GraduationCap size={32} className="text-black"/>Course</span>
          <p className="text-xl md:text-2xl text-gray-800 font-bold">{studentdata.course}</p>
          </div>
          <div className="rounded-xl px-5 py-4 w-full bg-white shadow-xl text-sm md:w-3/4 mb-4">
            <span className="mb-1 text-gray-500 text-base md:text-lg font-medium">📆Year</span>
          <p className="text-xl md:text-2xl text-gray-800 font-bold">{studentdata.year}</p>
          </div>
        </div>
        <div className="flex justify-center">

        <button className="bg-amber-500 text-white rounded shadow-2xl px-2 py-1.5 text-sm font-medium md:text-xl md:px-5 md:py-3 cursor-pointer">
          Edit Student Information
        </button>
        </div>
      </div>
    </div>
  );
};

export default SingleStudent;
