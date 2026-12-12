
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  User: null,
  isAuthenticated: false,
};

const UserSlice = createSlice({
  name: "User",
  initialState,

  reducers: {
    AddUser: (state, action) => {
      state.User = action.payload;
      state.isAuthenticated = true;
    },

    UpdateUser: (state, action) => {
      if (state.User) {
        state.User = {
          ...state.User,
          ...action.payload,
        };
      }
    },

    RemoveUser: (state) => {
      state.User = null;
      state.isAuthenticated = false;
    },
  },
});

export const {
  AddUser,
  UpdateUser,
  RemoveUser,
} = UserSlice.actions;

export default UserSlice.reducer;
