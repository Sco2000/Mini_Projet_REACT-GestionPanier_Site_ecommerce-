import { createContext, useContext, useEffect, useState } from "react";
import { getUSers } from "../api/products";

const ProductsContext = createContext()

export function MyProductsProvider({children}){
    const [products, setProducts]=useState([])

    useEffect(() => {
    const fetchProducts = async () => {
        const res = await getUSers()
        setProducts(res.data)
    }
        fetchProducts()
    }, [])
    
    return  (
        <ProductsContext.Provider value={{products, setProducts}}>
            {children}
        </ProductsContext.Provider>
    )
}

export default function useProduct(){
    const context = useContext(ProductsContext)
    if(!context) throw new Error("The component must be within the provider:") 
    return context;
}