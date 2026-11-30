import { configureStore } from "@reduxjs/toolkit";
import subUser from "./subUser/SubuserSlice"



export const SubAdminstore = configureStore({
    reducer:{
       subUser
    }
})
 