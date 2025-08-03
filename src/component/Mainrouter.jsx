import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import SingleStudent from '../pages/SingleStudent'
import Error from '../pages/Error'


const Mainrouter = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Home/>}>
            </Route>
           <Route path=':id' element={<SingleStudent/>}/>
           <Route path='*' element={<Error/>}/>
        </Routes>
    
    </div>
  )
}

export default Mainrouter
