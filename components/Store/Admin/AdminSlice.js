
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  admin: null,
  isAuthenticated: false,
};

const adminSlice = createSlice({
  name: "admin",
  initialState,

  reducers: {
    AddAdmin: (state, action) => {
      state.admin = action.payload;
      state.isAuthenticated = true;
    },

    UpdateAdmin: (state, action) => {
      if (state.admin) {
        state.admin = {
          ...state.admin,
          ...action.payload,
        };
      }
    },

    RemoveAdmin: (state) => {
      state.admin = null;
      state.isAuthenticated = false;
    },
  },
});

export const {
  AddAdmin,
  UpdateAdmin,
  RemoveAdmin,
} = adminSlice.actions;

export default adminSlice.reducer;
