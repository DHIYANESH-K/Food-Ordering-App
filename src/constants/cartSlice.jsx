import { createSlice } from "@reduxjs/toolkit";

let cartSlice=createSlice({
    name:"cart",
    initialState:{
        items:[]
    },
    reducers:{
        additems:(state,action)=>{
            state.items.push(action.payload)
        },
        removeitems:(state,action)=>{
            state.items=state.items.filter((x,y)=>{ return  y!==action.payload})
        }
    }
})
export let {additems, removeitems}=cartSlice.actions;
export default cartSlice.reducer;

