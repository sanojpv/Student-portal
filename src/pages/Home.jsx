import React, { useContext, useEffect, useState } from "react";
import { allstudents } from "../data/StuentsData";
import { useNavigate } from "react-router-dom";
import { formcontext } from "../context/Formcontext";
import { Eye,Trash2,UserPlus} from "lucide-react";
const Home = () => {
  const [students, setStudents] = useState(allstudents);
  const [modal, setModal] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [studentsId,setStudentsId]=useState(null);
  const [studentsName,setStudentsName]=useState(null);
  const navigate = useNavigate();
  const { update } = useContext(formcontext);

  useEffect(() => {
    if (update) {
      setStudents(update);
    }
  }, [update]);
  const handleDelete = (id,name) => {
 setStudentsId(id);
setStudentsName(name)
  setModal(true);
   
  };
   const confirmDelete=()=>{
  const id=  studentsId
      const nlist = students.filter((studnt) => studnt.id !== id);
      console.log(nlist);
      setStudents(nlist);
      setModal(false)
     
   }
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 py-10 px-4">
      {/* Header */}
      {
        modal?'' 
        :
      <div className="flex justify-between items-center mb-10 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800">🎓 Students Portal</h1>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 font-medium rounded-lg shadow-lg transition duration-200 cursor-pointer flex items-center justify-center"
          onClick={() => navigate("addnewstudent")}
        >
         <UserPlus className="mr-2"/>Add New Student
        </button>
      </div> 
      }

      {/* Student Cards */}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        { modal ? (
          <div className="fixed inset-0 flex items-center justify-center z-50">

          <div className="border-2 border-red-500 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition duration-300 w-fit">
            <p className="p-4">

              Are you sure you want to remove this from the system? This
              action cannot be undone.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-1 rounded-md text-xl cursor-pointer" onClick={()=>setModal(false)}
               
              >
                Cancle
              </button>
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md text-xl cursor-pointer"
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
          </div>
        ) : (
          <>
            {students.map((student) => (
              <div
                key={student.id}
                className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition duration-300"
              >
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                  {student.name.charAt(0)}
                </div>
                <p className="text-xl font-semibold text-gray-800">
                  {student.name}
                </p>
                <p className="text-gray-600 mb-4">{student.email}</p>

                <div className="flex gap-3 mt-4">
                  <button
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 font-medium rounded-md text-sm cursor-pointer flex items-center justify-center"
                    onClick={() => navigate(`${student.id}`)}
                  ><Eye className="text-gray-300 mr-2"/>
                    View
                  </button>

                  {/* <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-1 rounded-md text-sm">
                Edit
              </button> */}
                  <button
                    className="bg-red-500 hover:bg-red-600 text-white font-medium px-4 py-1 rounded-md text-sm cursor-pointer flex items-center justify-center"
                    onClick={() => handleDelete(student.id,students.name)}
                  ><Trash2 className="text-gray-300 mr-2"/>
                    Delete
                  </button>
                </div>
              </div>
            ))}{" "}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
