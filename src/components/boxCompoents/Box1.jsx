import React from 'react'
import { ShoppingCart } from 'lucide-react'

export default function Box1() {
  return (
        <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-2">
                <ShoppingCart size={32} className='text-blue-500'/>
                <h1 className="text-3xl font-bold text-gray-900">Shopping Cart Example</h1>
            </div>
            <p className="text-gray-600">A practical example of React Context for state management</p>
        </div>
  )
}
