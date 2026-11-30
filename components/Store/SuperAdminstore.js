import { configureStore } from "@reduxjs/toolkit";
import superAdminSlice from "./superAdmin/SuperadminSlice"
export const SuperAdminstore = configureStore({
    reducer:{
   superAdmin:superAdminSlice
    }
})
 