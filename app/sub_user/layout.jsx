"use client"

import React from 'react'
import { Provider } from 'react-redux'
import LayoutCompo from './LayoutCompo'
import { SubAdminstore } from '@/components/Store/SubuserStore'

const layout = ({children}) => {
  return (
    <Provider store={SubAdminstore}>
        
   <LayoutCompo>
     {children}

   </LayoutCompo>
    </Provider>
  )
}

export default layout