import React, { useContext } from 'react'
import { ShoppingCart } from 'lucide-react'
import Box2Card from '../cardComponent/Box2Card'
import { ProductsContext } from '../../context/dataContext'
import useProduct from '../../context/productsContext'

export default function Box2({toggleAdd}) {
  
  const {products} = useProduct()
  return (
    <div className='box2 h-44 grid grid-cols-1 md:grid-cols-3 gap-6'>
    {products.map(p=> <Box2Card key={p.id} product={p} toggleAdd={toggleAdd}/>)}
    </div>
  )
}