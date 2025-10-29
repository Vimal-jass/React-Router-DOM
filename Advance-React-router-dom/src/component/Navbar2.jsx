import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Navbar2 = () => {
const Navigate = useNavigate()



  return (
     <div className="flex sticky top-0 left-0 items-center justify-left px-8 py-4 bg-gray-900 text-white shadow-md">
            <h2 onClick={()=>{
                Navigate('/')
            }} className="bg-red-500 text-xl px-10 py-3 rounded m-2 cursor-pointer active:scale-95 font-semibold ">Home</h2>
            <h2 onClick={()=>{
                Navigate(+1)
            }} className="bg-red-500 text-xl px-10 py-3 rounded m-2 cursor-pointer active:scale-95 font-semibold ">Next</h2>
            <h2 onClick={()=>{
                Navigate(-1)
            }} className="bg-red-500 text-xl px-10 py-3 rounded m-2 cursor-pointer active:scale-95 font-semibold ">Back</h2>
        </div>
  )
}

export default Navbar2