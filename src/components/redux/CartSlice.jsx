import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
    name: "cart",
    initialState: {
        cart: []
    },
    reducers: {
        addtoCart: (state, action) => {
            var found = state.cart.find((p) => p.id == action.payload.id)
            if (found) {
                found.Quantity += 1;
            } else {
                action.payload.Quantity = 1;
                // this is used to initialize the Quantity.
                console.log("state...", state.cart)
                console.log(action)
                state.cart.push(action.payload)
            }
        },
        RemoveFromCart: (state, action) => {
            console.log("State..")
            state.cart = state.cart.filter(s => s.id != action.payload.id)
        }

    
    }

})
export default CartSlice.reducer;
export const { addtoCart, RemoveFromCart } = CartSlice.actions;

