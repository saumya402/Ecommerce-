import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
    name: "cart",
    initialState: {
        cart: []
    },
    reducers: {


        addtoCart: (state, action) => {

            console.log("state...", state.cart)
            console.log(action)
            state.cart.push(action.payload)
        }
    }

})
export default CartSlice.reducer;
export const { addtoCart } = CartSlice.actions;