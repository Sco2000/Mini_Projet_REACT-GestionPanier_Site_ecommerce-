import React from 'react'
import { useCart } from '../../context/cartContext'



export default function Box2Card({product}) {
const {toggleAdd} = useCart()

  return (
    <div className="bg-white h-full rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className={`text-xl font-semibold  text-gray-900 mb-2"`}>{product.name}</h3>
        <p className="text-gray-600 mb-4">{`$${product.price}`}</p>
        <button onClick={()=>toggleAdd(product)} disabled={product.stock <= 0} className={`text-white px-6 py-2 rounded-md font-medium transition-colors ${product.stock <= 0 ? "cursor-not-allowed bg-gray-400": "bg-blue-500 hover:bg-blue-600"}`}>
            Add to Cart
        </button>
    </div>
  )
}
