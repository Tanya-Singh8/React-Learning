
import {configureStore, createSlice} from "@reduxjs/toolkit"

const INITIAL_VALUE={
    counter:0,
    privacy:false
}

const counterSlice=createSlice({
    name:'counter',
    initialState:{counterVal:0},
    reducers:{
        increment:(state)=>{
           state.counterVal++;
        },
        decrement:(state,action)=>{
           state.counterVal--;
        },
        add:(state,action)=>{
            state.counterVal+=Number(action.payload);
        },
        substract:(state,action)=>{
              state.counterVal-=Number(action.payload);
        }
    }
})

const privacySlice=createSlice({
    name:'privacy',
    initialState:false,
    reducers:{
        toggle:(state)=>{
           return state=!state
        }
    }
})

const counterStore=configureStore({reducer:{
    counter:counterSlice.reducer,
    privacy:privacySlice.reducer
}});

export const counterActions=counterSlice.actions;
export const privacyActions=privacySlice.actions;

export default counterStore