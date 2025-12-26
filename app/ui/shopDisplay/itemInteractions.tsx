"use client"

import { useCart } from "@/app/contexts/cartContext"
import { useState } from "react"
import { Product } from "../../lib/type"

type Props={
    className?:string,
    product:Product,
}

export function AddRemoveItemButton({className="",product}:Props){
    const {addToCart,removeFromCart,getItem}=useCart()
    function handleAddClick(e:React.MouseEvent<HTMLButtonElement>){
        addToCart(product)
    }
    function handleRemoveClick(e:React.MouseEvent<HTMLButtonElement>){
        removeFromCart(product)
    }
    const cardItem=getItem(product)
    if (cardItem===undefined){
        return <button className={`${className} bg-green-600 hover:bg-green-700 cursor-pointer`} onClick={handleAddClick} >Add To Cart</button>
    }
    else{
        return <button className={`${className} bg-red-600 hover:bg-red-700 cursor-pointer`} onClick={handleRemoveClick}>Remove</button>
    }
}
export function IncreaseItemButton({className="",product}:Props){
    const {addItemQuantity,getItem}=useCart()
    const cardItem=getItem(product)
    if (cardItem===undefined) return <></>;
    return <button className={`${className} cursor-pointer`} onClick={()=>{addItemQuantity(product,1)}}>+</button>
}

export function DecreaseItemButton({className="",product}:Props){
    const {addItemQuantity,getItem}=useCart()
    const cardItem=getItem(product)
    if (cardItem===undefined) return <></>;
    return <button className={`${className} cursor-pointer`} onClick={()=>{addItemQuantity(product,-1)}}>-</button>
}

export function QuantityBox({className="",product}:Props){

    const {cart,setItemQuantity,getItem}=useCart()
    const cardItem=getItem(product)
    if (cardItem===undefined) return <></>;

    function validateInput(e:React.ChangeEvent<HTMLInputElement>){
        if(/^[0-9]+$/.test(e.target.value) || e.target.value==""){
            setItemQuantity(product,Number(e.target.value))
        }
    }
    return <input type="text" value={cardItem?.quantity} onChange={validateInput} className={`${className} text-center bg-white text-black`}/>
}
