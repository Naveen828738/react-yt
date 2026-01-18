import React, { useEffect, useState } from 'react'

const App = () => {
  const [message,setMessage] = useState("")
  useEffect(()=>{
    fetch("/api")
    .then((res)=>res.json())
    .then(data=> setMessage(data.message))
  },[])

  return (
    <div className='text-7xl text-emerald-600'>
      <h1>Welcome to frontend</h1>
      <h2>Backend data : {message}</h2>
    </div>
  )
}

export default App
