"use client"

import {createContext, useContext,useState,ReactNode} from "react"
import { Product } from "../lib/type"

type ShopDialogContextType={
    open:boolean,
    product: Product|undefined,
    changeProduct:(newProduct:Product)=>void,
    openDialog:()=>void,
    closeDialog:()=>void,
}

const ShopDialogContext=createContext<ShopDialogContextType|undefined>(undefined)


export function ShopDialogProvider({children}:{children:ReactNode}){
    const [open,setOpen]=useState<boolean>(false)
    const [product,setProduct]=useState<Product|undefined>(undefined)

    function changeProduct(newProduct:Product){
        setProduct(newProduct)
    }
    function openDialog(){
        setOpen(true)
    }
    function closeDialog(){
        setOpen(false)
    }

    return <ShopDialogContext.Provider value={{open,product,changeProduct,openDialog,closeDialog}}>
        {children}
        </ShopDialogContext.Provider>
}

export function useShopDialog(){
    const context=useContext(ShopDialogContext)
    if (!context) throw new Error("useCart must be used within ShopDialogProvider");
    return context
}