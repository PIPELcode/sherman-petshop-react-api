import { createSlice } from "@reduxjs/toolkit";

const INITIAL_STATE = {
    currentUser: JSON.parse(localStorage.getItem("user")) || null,
    isLoggedIn: !!localStorage.getItem("user"),
    error: null,
}

const userSlice = createSlice ({
    name: "user",
    initialState: INITIAL_STATE,
    reducers: {

        register: (state, action) => {
            state.currentUser = action.payload;
            state.isLoggedIn = false;
            state.error = null;
        },
        login: (state, action) => {
            if (
                state.currentUser &&
                state.currentUser.email === action.payload.email &&
                state.currentUser.password === action.payload.password
            ) {
                state.isLoggedIn = true;
                state.error = null;
            } else {
                state.error = "Usuario no registrado o credenciales inválidas";
            }
        },

        logout: (state) => {
            state.currentUser = null;
            state.isLoggedIn = false;
            state.error = null;
        },
    },
});

export const { register, login, logout } = userSlice.actions;
export default userSlice.reducer;