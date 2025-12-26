"use client"

import { useCart } from "@/app/contexts/cartContext"
import Card from "@/app/ui/card"
import { CartItem } from "@/app/lib/type"

type Props={
    className?:string
}

export default function CartDisplay({className}:Props){
    const {cart}=useCart()
    return <div className={`${className} grid grid-cols-1 md:grid-cols-2 gap-10`}>
            {cart.map((cartItemInfo:CartItem)=>{
                return <Card key={cartItemInfo.product.id} itemInfo={cartItemInfo.product}/>
            })}
        </div>
}