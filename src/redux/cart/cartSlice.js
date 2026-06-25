import { createSlice } from "@reduxjs/toolkit"
import { addItemToCart as addItemUtil, quantityDown as quantityDownUtil, quantityUp as quantityUpUtil, clearCart as clearCartUtil } from "./cart-utils"


const initialCartState = {
    cartItems: [],
    isVerified: false,
}

const cartSlice = createSlice({
    name: "cart",
    initialState: initialCartState,

    reducers: {

        setVerification: (state, action) => {
            state.isVerified = action.payload;
        },
        // agregar una funcion al carrito para que cuando el usuario no este logeado no se puede acceder al carito//

        addItemToCart: (state, action) => {
            state.cartItems = addItemUtil(state.cartItems, action.payload);
        },

        quantityDown: (state, action) => {
            state.cartItems = quantityDownUtil(state.cartItems, action.payload);
        },

        quantityUp: (state, action) => {
            state.cartItems = quantityUpUtil(state.cartItems, action.payload);
        },

        clearCart: (state) => {
            state.cartItems = clearCartUtil();
        }

    }

})

export const { setVerification, addItemToCart, clearCart, quantityDown, quantityUp } = cartSlice.actions;
export default cartSlice.reducer;