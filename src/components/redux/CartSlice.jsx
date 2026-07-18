import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
    name : "cart",
    initialState : {
        cart:[]
    },
    reducers:{
        //action
        //2 prams
        //state == initialState
        //action --1)type,payload
        //type -> action call ---> switch case..
        //type --> name/actionname  --> cart/addtoCart
        //payload object --->

        addtoCart:(state,action)=>{
         
            console.log("state...",state.cart)
            console.log(action)
        }
    }

})
export default CartSlice.reducer;