import { configureStore } from "@reduxjs/toolkit";


import user from "./userStor/UserSlice"

export const Userstore = configureStore({
    reducer:{
    user
     }
}) 
 