
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  subUser: null,
  isAuthenticated: false,
};

const subUserSlice = createSlice({
  name: "subUser",
  initialState,

  reducers: {
    AddsubUser: (state, action) => {
      state.subUser = action.payload;
      state.isAuthenticated = true;
    },

    UpdatesubUser: (state, action) => {
      if (state.subUser) {
        state.subUser = {
          ...state.subUser,
          ...action.payload,
        };
      }
    },

    RemovesubUser: (state) => {
      state.subUser = null;
      state.isAuthenticated = false;
    },
  },
});

export const {
  AddsubUser,
  UpdatesubUser,
  RemovesubUser,
} = subUserSlice.actions;

export default subUserSlice.reducer;
