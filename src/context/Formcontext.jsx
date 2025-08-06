import React, { createContext, useState } from 'react'

export const  formcontext=createContext()
const Formcontext = ({children}) => {
  const [update,setUpdate]=useState(null)
  console.log(update);
  console.log(children);
  
  return (
    <div>
      <formcontext.Provider  value={{update,setUpdate}}>
        {children}
      </formcontext.Provider>
    </div>
  )
}

export default Formcontext
