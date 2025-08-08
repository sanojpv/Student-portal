import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { allstudents } from "../data/StuentsData";
import { UserRoundCheck, Mail, GraduationCap,X,Save,UserPen,SquarePen } from "lucide-react";
import { formcontext } from "../context/Formcontext";

const SingleStudent = () => {
  const { id } = useParams();
  
  const [studentdata, setStudent] = useState(allstudents);
  const [editstudent, setEditstudent] = useState(null);
  // console.log(studentdata);
  const{ update, setUpdate}=useContext(formcontext)

  useEffect(() => {
    const data = studentdata.find((stdnt) => stdnt.id == id);
    setStudent(data);
  }, [id]);
  const handleedit = () => {
    const updatedlist = allstudents.map((stu) =>
      stu.id === editstudent.id ? editstudent : stu
    );
   console.log(updatedlist);
   

    setStudent(editstudent);

    setEditstudent(null);
setUpdate(updatedlist)
   
  };
  return (
    <div className="flex justify-center">
      {editstudent ? (
        <div className="border border-white m-2 rounded bg-gray-300 p-4 md:w-5/6">
          <div className="grid grid-rows-1 place-items-center">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleedit();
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
                  value={editstudent.name}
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
                  value={editstudent.email}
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
                  value={editstudent.age}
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
                  value={editstudent.course}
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
                  value={editstudent.year}
                  onChange={(e) =>
                    setEditstudent({ ...editstudent, year: e.target.value })
                  }
                  className="border-2 border-gray-500 rounded-xl outline-0 px-3 py-2 w-75 md:w-full"
                />
              </div>
              <div className="flex">
                <button
                  type="submit"
                  className="px-3 py-2 font-medium text-xl bg-blue-500 rounded shadow-2xl w-1/2 m-2 cursor-pointer flex items-center justify-center"
                 
                > <Save size={30} className="text-gray-400 mr-2"/>
                  Save
                </button>
                <button
                  type="submit"
                  className="px-3 py-2 font-medium text-xl bg-gray-500 rounded shadow-2xl w-1/2 m-2 cursor-pointer flex items-center justify-center" 
                ><X size={30} className="text-gray-400 mr-2"/>
                  cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        <div>
          <div className="m-5">
            <Link
              to="/"
              className="border rounded-md px-2 py-1.5 bg-white ml-5 text-xl text-violet-500"
            >
              ← Back to list
            </Link>
          </div>

          <div className="border border-white m-2 rounded bg-gray-300 p-4 sm:min-w-full md:min-w-full">
            <div className="grid grid-rows-5 place-items-center">
              <div className="rounded-xl px-5 py-4 w-full bg-white shadow-xl text-sm md:md:w-5xl mb-4">
                <span className="mb-1 text-gray-500 text-base flex items-center md:text-lg font-medium md:mb-2">
                  {" "}
                  <UserRoundCheck
                    size={30}
                    strokeWidth={2}
                    className="text-blue-500 mr-2"
                  />
                  Full Name
                </span>
                <p className="text-xl md:text-2xl text-gray-800 font-bold">
                  {studentdata.name}
                </p>
              </div>
              <div className="rounded-xl px-5 py-4 w-full bg-white shadow-xl text-sm md:w-5xl mb-4">
                <span className="mb-1 flex items-center text-gray-500 text-base md:text-lg font-medium md:mb-2">
                  <Mail size={32} className="text-green-500 mr-2" />
                  Email Address
                </span>
                <p className="text-xl md:text-2xl text-gray-800 font-bold">
                  {studentdata.email}
                </p>
              </div>
              <div className="rounded-xl px-5 py-4 w-full bg-white shadow-xl text-sm md:w-5xl mb-4">
                <span className="mb-1 text-gray-500 text-base md:text-lg font-medium">
                  🎂Age
                </span>
                <p className="text-xl md:text-2xl text-gray-800 font-bold">
                  {studentdata.age}
                </p>
              </div>
              <div className="rounded-xl px-5 py-4 w-full bg-white shadow-xl text-sm md:w-5xl mb-4">
                <span className="mb-1 flex items-center text-gray-500 text-base md:text-lg font-medium">
                  <GraduationCap size={32} className="text-black mr-2" />
                  Course
                </span>
                <p className="text-xl md:text-2xl text-gray-800 font-bold">
                  {studentdata.course}
                </p>
              </div>
              <div className="rounded-xl px-5 py-4 w-full bg-white shadow-xl text-sm md:w-5xl mb-4">
                <span className="mb-1 text-gray-500 text-base md:text-lg font-medium">
                  📆Year
                </span>
                <p className="text-xl md:text-2xl text-gray-800 font-bold">
                  {studentdata.year}
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <button
                className="bg-amber-500 text-white rounded shadow-2xl px-2 py-1.5 text-sm font-medium md:text-xl md:px-5 md:py-3 cursor-pointer flex items-center justify-center"
                onClick={() => setEditstudent(studentdata)}
              >
                <SquarePen  className="mr-2"/>Edit Student Information
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleStudent;
