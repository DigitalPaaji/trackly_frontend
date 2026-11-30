"use client"
import Loder from '@/components/Loder'
import { AddsubUser } from '@/components/Store/subUser/SubuserSlice'
import SubUserSlider from '@/components/subuser/SubUserSlider'
import { base_url } from '@/components/utils'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
axios.defaults.withCredentials=true



const LayoutCompo = ({children}) => {
const [loding,setLoading] =useState(true) 
const route = useRouter()
const dispatch = useDispatch()

    const verifyAdmin  = async()=>{
        setLoading(false)
        try {
        const response = await axios.get(`${base_url}/subuser/auth/getsubuser`)
        const data = await response.data;
        if(data.success){
         dispatch(AddsubUser(data.data))
            setLoading(false)
        }else{
            toast.error(data.message)
            route.push("/login")
        }
    } catch (error) {
            toast.error(error?.response?.data?.message)
            route.push("/login")
        }
    }


useEffect(()=>{
    verifyAdmin()
},[])

if(loding){
    return <Loder />
}
  return (
    <div className='flex'>
        <SubUserSlider />
        <div className='flex-1 h-screen overflow-auto'>

        {children}
        </div>
        
        </div>
  )
}

export default LayoutCompo