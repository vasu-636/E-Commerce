// src/components/ProductCard.jsx
import { useDispatch } from 'react-redux'
import { addToCartAsync } from '../features/cart/cartSlice'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const stars = Math.floor(product.rating || 0)

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden group hover:-translate-y-1 transition duration-300 relative">
      
      {/* Sale Badge */}
      {product.sale && (
        <span className="absolute top-3 left-3 bg-accent text-white text-xs px-3 py-1 rounded-full z-10">
          Sale
        </span>
      )}

      {/* Product Image */}
      <div
        className="h-64 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${product.image})` }}
      >
        {/* Hover Overlay */}
        <div className="
          absolute inset-0
          bg-black/70
          flex items-center justify-center gap-3
          opacity-0
          group-hover:opacity-100
          transition
        ">
          <button
            onClick={() => dispatch(addToCartAsync(product))}
            className="bg-accent text-white px-5 py-2 rounded-lg hover:bg-orange-600"
          >
            🛒 Add to Cart
          </button>

          <button className="border border-white text-white px-4 py-2 rounded-lg">
            ♡
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>

        <div className="text-yellow-400 text-sm my-2">
          {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
        </div>

        <div>
          {product.oldPrice && (
            <span className="text-gray-400 line-through mr-2">
              ${product.oldPrice}
            </span>
          )}
          <span className="text-accent font-bold text-lg">
            ${product.price}
          </span>
        </div>
      </div>
    </div>
  )
}
