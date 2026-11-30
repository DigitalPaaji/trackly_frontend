
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  supadmin: null,
  isAuthenticated: false,
};

const superAdminSlice = createSlice({
  name: "superAdmin",
  initialState,

  reducers: {
    AddSuperAdmin: (state, action) => {
      state.supadmin = action.payload;
      state.isAuthenticated = true;
    },

    UpdateSuperAdmin: (state, action) => {
      if (state.supadmin) {
        state.supadmin = {
          ...state.supadmin,
          ...action.payload,
        };
      }
    },

    RemoveSuperAdmin: (state) => {
      state.supadmin = null;
      state.isAuthenticated = false;
    },
  },
});

export const {
  AddSuperAdmin,
  UpdateSuperAdmin,
  RemoveSuperAdmin,
} = superAdminSlice.actions;

export default superAdminSlice.reducer;
