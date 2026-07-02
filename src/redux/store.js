import { combineReducers, configureStore } from "@reduxjs/toolkit";

import { persistReducer, persistStore } from "redux-persist";

import storage from "redux-persist/lib/storage";

import userReducer from "./user/userSlice";
import cartReducer from "./cart/cartSlice";

import { FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";


const reducers = combineReducers({
    cart: cartReducer,
    user: userReducer,
})

const persitConfig = {
    key: "root",
    storage,
    whitelist: ["cart", "user"],

}

const persistedReducer = persistReducer(persitConfig, reducers)


export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
            
        }),
})

export const persistor = persistStore(store)