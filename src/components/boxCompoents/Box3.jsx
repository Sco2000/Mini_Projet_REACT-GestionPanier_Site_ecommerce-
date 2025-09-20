import React, { useContext } from 'react'
import Box3Card from '../cardComponent/Box3Card'
import { useCart } from '../../context/cartContext'

export default function Box3() {
    const {carts, total} = useCart()
    // console.log(carts);
    
  return (
    <div className='flex flex-col align-baseline pt-4 w-full'>
        <h2 className="text-2xl flex font-bold text-gray-900 mb-8">Your Cart</h2>
            {carts.length>0 ?
                <div className='px-3 py-5 bg-white rounded-lg'>
                    <h1 className="text-3xl flex font-bold text-gray-900">Shopping Cart</h1>
                        {carts.map(cart=> <Box3Card key={cart.id} product={cart}/>)}
                        <div className="pt-4 border-gray-200">
                            <div className="flex justify-end">
                                <p className="text-xl font-extrabold text-gray-900">Total: ${total}</p>
                            </div>
                        </div>
                </div>
                :
                <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200 text-center">
                    <p className="text-gray-500 text-lg">Your cart is empty</p>
                </div>
            }
    </div>
  )
}
