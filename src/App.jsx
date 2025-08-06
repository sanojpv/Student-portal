import React from 'react'
import Navbar from './component/Navbar'
import Home from './pages/Home'
import Mainrouter from './component/Mainrouter'
import Formcontext from './context/Formcontext'

const App = () => {
  return (
    <div className='min-h-screen bg-blue-800'>
      
      <Navbar />
     <Mainrouter/>

      
    </div>
  )
}

export default App
