// src/components/Navbar.jsx
import { useSelector, useDispatch } from 'react-redux'
import { setSearchQuery } from '../features/products/productsSlice'

export default function Navbar({ onCartClick }) {
  const dispatch = useDispatch()

  const totalItems = useSelector(state =>
    state.cart.reduce((sum, item) => sum + item.quantity, 0)
  )

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
          🛍️ Mantu
        </h1>

        <div className="flex items-center gap-6">

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search products..."
            onChange={e => dispatch(setSearchQuery(e.target.value))}
            className="border rounded-lg px-4 py-2 hidden md:block focus:ring-2 focus:ring-accent"
          />

          {/* CART */}
          <button
            onClick={onCartClick}
            className="relative cursor-pointer"
          >
            🛒
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-blue text-xs px-2 rounded-full">
                {totalItems}
              </span>
            )}
          </button>

          <span className="cursor-pointer">👤</span>
        </div>
      </div>
    </nav>
  )
}
