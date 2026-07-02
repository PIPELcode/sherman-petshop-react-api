import apiClient from "../../axios/axiosClient";

export const registerUser = async (userData) => {
    return await apiClient.post("/user/register", userData);
}

export const loginUser = async (credentials) => {
    return await apiClient.post("/user/login", credentials);
}

export const getUserProfile = async (token) => {
    return await apiClient.get("/user/profile", {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });
}