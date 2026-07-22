import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "./redux/CartSlice" 
import bankReducer from "./redux/BankSlice"

export const store = configureStore({
    reducer:{
        bank : bankReducer,
        cart:cartReducer,
        
    }
})