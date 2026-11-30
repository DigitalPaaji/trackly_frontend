"use client"
import { SuperAdminstore } from '@/components/Store/SuperAdminstore'
import React from 'react'
import { Provider } from 'react-redux'
import LayoutCompo from './LayoutCompo'

const layout = ({children}) => {
  return (
    <Provider store={SuperAdminstore}>
        
   <LayoutCompo>
     {children}

   </LayoutCompo>
    </Provider>
  )
}

export default layout