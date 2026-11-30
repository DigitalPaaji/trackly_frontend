"use client"

import React from 'react'
import { Provider } from 'react-redux'
import LayoutCompo from './LayoutCompo'
import { Adminstore } from '@/components/Store/AdminStore'

const layout = ({children}) => {
  return (
    <Provider store={Adminstore}>
        
   <LayoutCompo>
     {children}

   </LayoutCompo>
    </Provider>
  )
}

export default layout