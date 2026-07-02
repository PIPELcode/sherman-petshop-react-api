import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// Servicios para conectarse a la DB
import { registerUser, loginUser } from "../../services/user/userServices.js"; 

export const registerDB = createAsyncThunk("user/register", async (userData) => {
    const response = await registerUser(userData);
    return response.data;
});

export const loginDB = createAsyncThunk("user/login", async (credentials) => {
    const response = await loginUser(credentials);
    return response.data;
});


const INITIAL_STATE = {
    currentUser: null,
    isLoggedIn: false,
    error: null,
}

const userSlice = createSlice({
    name: "user",
    initialState: INITIAL_STATE,
    reducers: {
        logout: (state) => {
            state.currentUser = null;
            state.isLoggedIn = false;
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder
            // REGISTRO
            .addCase(registerDB.fulfilled, (state, action) => {
                state.currentUser = action.payload;
                state.isLoggedIn = false;
                state.error = null;
            })
            .addCase(registerDB.rejected, (state) => {
                state.error = "Error al registrar el usuario";
            })

            // LOGIN
            .addCase(loginDB.fulfilled, (state, action) => {
                state.currentUser = action.payload;
                state.isLoggedIn = true;
                state.error = null;
            })
            .addCase(loginDB.rejected, (state) => {
                state.isLoggedIn = false;
                state.error = "Usuario no registrado o credenciales inválidas";
            });
    },
});


export const { logout } = userSlice.actions;
export default userSlice.reducer;