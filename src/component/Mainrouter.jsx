import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import SingleStudent from "../pages/SingleStudent";
import Error from "../pages/Error";
import Formcontext from "../context/Formcontext";
import StudentForm from "../pages/StudentForm";

const Mainrouter = () => {
  return (
    <div>
      <Formcontext>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="addnewstudent" element={<StudentForm/>}/>
          <Route path=":id" element={<SingleStudent />} />
          <Route path="*" element={<Error />} />
        </Routes>
      </Formcontext>
    </div>
  );
};

export default Mainrouter;
