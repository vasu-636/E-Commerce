import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'


// Async thunk (simulating server interaction)
export const addToCartAsync = createAsyncThunk(
'cart/addToCartAsync',
async (product) => {
await new Promise(res => setTimeout(res, 500)) // simulate API delay
return product
}
)


const initialState = JSON.parse(localStorage.getItem('cart')) || []


const cartSlice = createSlice({
name: 'cart',
initialState,
reducers: {
removeFromCart(state, action) {
const updated = state.filter(i => i.id !== action.payload)
localStorage.setItem('cart', JSON.stringify(updated))
return updated
},
},
extraReducers: (builder) => {
builder.addCase(addToCartAsync.fulfilled, (state, action) => {
const item = state.find(i => i.id === action.payload.id)
if (item) item.quantity++
else state.push({ ...action.payload, quantity: 1 })
localStorage.setItem('cart', JSON.stringify(state))
})
}
})


export const { removeFromCart } = cartSlice.actions
export default cartSlice.reducer