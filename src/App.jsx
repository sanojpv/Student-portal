import React from 'react'
import Navbar from './component/Navbar'
import Home from './pages/Home'
import Mainrouter from './component/Mainrouter'
import Formcontext from './context/Formcontext'
import Footer from './component/Footer'

const App = () => {
  return (
    <div className='min-h-screen'>
      
      <Navbar />
     <Mainrouter/>
     <Footer />
      
    </div>
  )
}

export default App
