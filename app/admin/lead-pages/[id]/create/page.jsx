"use client"
import CreateLeadpaga from '@/components/LeadsFol/CreateLeadpaga'
import { useParams } from 'next/navigation'
import React from 'react'

const page = () => {

const {id} =useParams()







  return (
        <div>  

<CreateLeadpaga   id={id}/>
        </div>
  )
}

export default page