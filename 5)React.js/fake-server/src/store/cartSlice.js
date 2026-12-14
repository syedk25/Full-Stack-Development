import {createSlice} from '@reduxjs/toolkit';        // import createSlice to Creating Slice 

let datafromWeb=localStorage.getItem("cart") ? JSON.parse(localStorage.getItem("cart")) : []; // Retrieving the cart data from localStorage or initializing as an empty array

const cartSlice = createSlice({     
    name: "cart",                                
    initialState: datafromWeb,              
    reducers:{                               
        addItem(state, action){    
            state.push(action.payload) 
            localStorage.setItem("cart",JSON.stringify([...state, action.payload]))
        },  
        removeItem(state, action){  
            let newProducts = state.filter(item => item.id !== action.payload)
            localStorage.setItem("cart", JSON.stringify([...newProducts]))
            return newProducts
        }
    }
})

export default cartSlice.reducer   

export let {addItem, removeItem} = cartSlice.actions     
 