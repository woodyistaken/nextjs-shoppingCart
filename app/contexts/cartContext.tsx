"use client"


import {createContext, useContext,useState,ReactNode} from "react"
import { CartItem,Product } from "@/app/lib/type"


type CartContextType={
    cart:CartItem[],
    addToCart:(product:Product)=>void,
    removeFromCart: (product:Product)=>void,
    clearCart: ()=>void,
    setItemQuantity:(product:Product, quantity:number)=>void,
    addItemQuantity:(product:Product, quantity:number)=>void,
    getItem: (product:Product)=>CartItem|undefined,
}

const CartContext=createContext<CartContextType|undefined>(undefined);

export function CartProvider({children}:{children:ReactNode}){

    const [cart,setCart]=useState<CartItem[]>([])

    function addToCart(product:Product){

        const verifyItem=getItem(product)
        if (verifyItem!==undefined) return;

        const newCartItem:CartItem={product:product,quantity:0}
        setCart([...cart,newCartItem])
        console.log(cart)
    }

    function removeFromCart(product:Product){

        setCart([...cart].filter((item,index)=>{return item.product.id!==product.id}))
    }
    function clearCart(){
        setCart([])
    }

    function setItemQuantity(product:Product, quantity:number){

        const item=getItem(product)
        if (item===undefined) return;

        const cardItemIndex=cart.indexOf(item)
        let prev=[...cart]
        item.quantity=quantity
        prev[cardItemIndex]=item
        setCart(prev)
    }
    function addItemQuantity(product:Product, quantity:number){

        const item=getItem(product)
        if (item===undefined) return;

        const cardItemIndex=cart.indexOf(item)
        let prev=[...cart]

        if(item.quantity+quantity<0) return;
        item.quantity+=quantity
        prev[cardItemIndex]=item
        setCart(prev)
    }


    function getItem(product:Product):CartItem|undefined{  
        return cart.find((item)=>{return item.product.id==product.id})
    }

    return <CartContext.Provider value={{cart,addToCart,removeFromCart,clearCart,setItemQuantity,addItemQuantity,getItem}}>
        {children}
    </CartContext.Provider>
}

export function useCart():CartContextType{
    const context=useContext(CartContext);
    if (!context) throw new Error("useCart must be used within CartProvider");
    return context;
}
