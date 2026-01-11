// src/features/products/productsSlice.js
import { createSlice } from '@reduxjs/toolkit'
import { products } from '../../data/products'

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    all: products,
    searchQuery: '',
  },
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload
    },
  },
})

export const { setSearchQuery } = productsSlice.actions
export default productsSlice.reducer
