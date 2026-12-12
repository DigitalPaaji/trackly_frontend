"use client"
import React from 'react'
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

const page = () => {
 const { supadmin } = useSelector((state) => state.superAdmin);


const loginLink = `${window.location.origin}/register?sid=${supadmin?._id || ""}`;

  return (
    <div>
      <button className='cursor-pointer' onClick={()=>{ navigator.clipboard.writeText(loginLink), toast.success("Register link copied!");}}>Register user Link</button>



    </div>
  )
}

export default page