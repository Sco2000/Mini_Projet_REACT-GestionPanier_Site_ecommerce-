import { createContext, useState, useContext } from "react";
import useProduct from "./productsContext";

export const CartContext = createContext();

export default function MyProvider({ children}){
    const [carts, setCarts] =useState([])
    const {products, setProducts} = useProduct()

    const toggleAdd = (prod, action="increase")=>{
        setCarts((prev)=> {
            const found = prev.find((p)=>p.id === prod.id)
            const currentProduct = products.find(p => p.id === prod.id);
            if(found){
                if (action==="increase") {
                    return prev.map((p)=> p.id===prod.id && currentProduct.stock > 0? {...p, quantite: p.quantite + 1}: p)
                } else{
                    return prev.map((p)=> p.id===prod.id && found.quantite > 1? {...p, quantite: p.quantite - 1}: p.id===prod.id && found.quantite === 1 ? null:p).filter((p)=>p!==null)
                }
            } else{
                if (action==="increase"){
                    return [...prev, {...prod, quantite: 1}]
                }
            }
        })

        setProducts((previous) =>{
            if (action==="increase") {
                return previous.map((produit) =>
                    produit.id === prod.id
                    ? { ...produit, stock: produit.stock - 1 }
                    : produit)
            }else{
                return previous.map((produit) =>
                    produit.id === prod.id
                    ? { ...produit, stock: produit.stock + 1 }
                    : produit)
            }
            });
    }

    const total = carts.reduce((acc, prod)=>acc + prod.price*prod.quantite, 0)

    const toggleDelete = (prod)=>{
    setCarts((prev)=>{
        return prev.map((p)=> p.id === prod.id ? null : p).filter((p)=>p!==null)
    })

    setProducts((previous) =>{
        console.log(previous);
    return previous.map((produit) =>
        produit.id === prod.id
    ? { ...produit, stock: produit.stock + prod.quantite }
    : produit
    )
    });

    }

    return (
        <CartContext.Provider value={{carts, total, toggleAdd, toggleDelete}}>     
            {children}
        </CartContext.Provider>
    )
}

export function useCart(){
    const context = useContext(CartContext);
    if(!context) throw new Error("The component must be within the provider:") 
    return context;
}