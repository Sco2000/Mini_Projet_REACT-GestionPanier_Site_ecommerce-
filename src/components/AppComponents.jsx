import React, { useEffect, useState } from 'react'
import Box1 from './boxCompoents/Box1'
import Box2 from './boxCompoents/Box2'
import Box3 from './boxCompoents/Box3'
import { getUSers } from '../api/products'
import { ProductsContext } from '../context/dataContext'
import MyProvider from '../context/cartContext'
import { MyProductsProvider } from '../context/productsContext'

export default function AppComponents() {
  // const [products, setProducts]=useState([])
  // const [carts, setCarts] =useState([])

  // useEffect(() => {
  // const fetchProducts = async () => {
  //   const res = await getUSers()
  //   setProducts(res.data)
  // }
  // fetchProducts()
  // }, [])
  
//   const toggleAdd = (prod)=>{
//     setCarts((prev)=> {
//       const found = prev.find((p)=>p.id === prod.id)
//       const currentProduct = products.find(p => p.id === prod.id);

//       // console.log(prev);
//       // console.log(prod);
//       // console.log(found);
      
//       if(found){
//         return prev.map((p)=> p.id===prod.id && currentProduct.stock > 0? {...p, quantite: p.quantite + 1}: p)
//       } else{
//         return [...prev, {...prod, quantite: 1}]
//       }
//     })
//     setProducts((previous) =>
//       previous.map((produit) =>
//         produit.id === prod.id
//     ? { ...produit, stock: produit.stock - 1 }
//     : produit
//   )
// );
// // console.log(prod);
// }

// const toggleDecrease = (prod)=>{
//   setCarts((prev)=> {
//   const found = prev.find((p)=>p.id === prod.id)
//   const currentProduct = products.find(p => p.id === prod.id);
// // console.log(found);
// // console.log(currentProduct);

//   if(found){
//     return prev.map((p)=> p.id===prod.id && found.quantite > 1? {...p, quantite: p.quantite - 1}: p.id===prod.id && found.quantite === 1 ? null:p).filter((p)=>p!==null)
//   }})

//   setProducts((previous) =>
//   previous.map((produit) =>
//     produit.id === prod.id
//   ? { ...produit, stock: produit.stock + 1 }
//   : produit
//   )
// );

// }

// const toggleDelete = (prod)=>{
//   setCarts((prev)=>{
//     return prev.map((p)=> p.id === prod.id ? null : p).filter((p)=>p!==null)
//   })

//   setProducts((previous) =>{
//     console.log(previous);
//   return previous.map((produit) =>
//     produit.id === prod.id
//   ? { ...produit, stock: produit.stock + produit.quantite }
//   : produit
//   )
//   });
// }
const nom = "Niang"

  return (
    <>
      <Box1/>
      <MyProductsProvider>
      <MyProvider>
        <Box2/>
        <Box3/>
      </MyProvider>
      </MyProductsProvider>
    </>
  )
}
