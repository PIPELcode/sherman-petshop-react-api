import apiClient from "../../axios/axiosClient";

export const getAllProducts = async (category) => {
    if (category === "Todas") {
        return await apiClient.get("/product");
    }
    return await apiClient.get(`/product?category=${category}`);
}

export const getProductById = async (productId) => {
    return await apiClient.get(`product/${productId}`);
}