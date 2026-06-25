import { combineReducers, configureStore } from "@reduxjs/toolkit";

import { persistReducer, persistStore } from "redux-persist";

import storage from "redux-persist/lib/storage";

import userReducer from "./user/userSlice";
import cartReducer from "./cart/cartSlice";
import productsReducer from "./products/productsSlice";


const reducers = combineReducers({
    cart: cartReducer,
    products: productsReducer,
    user: userReducer,
})

const persitConfig = {
    key: "root",
    storage,
    whitelist: ["cart", "products", "user"],

}

const persistedReducer = persistReducer(persitConfig, reducers)


export const store = configureStore({
    reducer: persistedReducer,
})

export const persistor = persistStore(store)