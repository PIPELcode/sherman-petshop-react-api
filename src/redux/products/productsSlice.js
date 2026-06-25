import { createSlice } from "@reduxjs/toolkit";
import productsData from "../../data/products.json";

const INITIAL_STATE = {
    products: [],
    isLoading: false,
    error: null,
}

export const productsSlice = createSlice({
    name: "products",
    initialState: INITIAL_STATE,
    reducers: {

        loadProducts: (state) => {
            state.products = productsData; 
        },
    },
});

export const { loadProducts } = productsSlice.actions;
export default productsSlice.reducer;