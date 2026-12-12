"use client"

import React from 'react'
import { Provider } from 'react-redux'
import LayoutCompo from './LayoutCompo'
import { Userstore } from '@/components/Store/UserStore'

const layout = ({children}) => {
  return (
    <Provider store={Userstore}>
        
   <LayoutCompo>
     {children}

   </LayoutCompo>
    </Provider>
  )
}

export default layout