import React from 'react'
import { Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from '../../context/cartContext';

export default function Box3Card({product}) {
  const {toggleAdd, toggleDelete} = useCart()
  return (
    <>
    <div className="flex items-center bg-white justify-between px-2 py-4 border-b border-gray-100">
        <div className="">
            <h4 className="font-medium text-gray-900">{product.name}</h4>
            <p className="text-gray-600">{`$${product.price}`}</p>
        </div>
        <div className="flex items-center gap-3">
            <button onClick={()=>toggleAdd(product, "decrease")} className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600">
                <Minus size={20} />
            </button>
            <span className="w-8 text-center font-medium">{product.quantite}</span>
            <button onClick={()=>toggleAdd(product)} className="w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600">
                 <Plus size={20} />
            </button>
            <button onClick={()=>toggleDelete(product)} className="w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-full ml-2">
                 <Trash2 size={20} />
            </button>
        </div>
    </div>
    </>
    
  )
}
