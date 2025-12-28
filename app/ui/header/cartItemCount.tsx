"use client"

import { useCart } from "@/app/contexts/cartContext"

type Props={
    className:string
}

export default function CartItemCount({className}:Props){
    const {cart}=useCart()

    return <div className={`${className} rounded-full bg-blue-700/50 text-gray-300  flex justify-center items-center px-2`}>{cart.length}</div>
}