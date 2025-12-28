"use client"

import { useCart } from "@/app/contexts/cartContext"
import { CartItem } from "@/app/lib/type"

type Props={
    className:string,    
}

export default function Checkout({className}:Props){
    const {cart}=useCart()
    function calculateTotal(){
        let total=0
        for( const cartItemInfo of cart){
            total+=cartItemInfo.quantity*cartItemInfo.product.price
        }
        return total
    }
    return <div className={`${className} flex flex-col gap-5 text-black`}>
        <h1 className={"text-2xl font-bold"}>Checkout</h1>
        <div className="flex flex-col gap-4 bg-gray-500 p-5 overflow-y-scroll h-[57vh] rounded-[20]">
            {cart.map((cartItemInfo:CartItem)=>{
                        return <div className="grid grid-rows-2 grid-cols-2 bg-gray-700 rounded-[20] p-3 text-white">
                            <div className='row-start-1 col-start-1 truncate'> {cartItemInfo.product.title}</div>
                            <div className='row-start-1 col-start-2 text-right'>${(cartItemInfo.quantity*Number(cartItemInfo.product.price)).toFixed(2)}</div>
                            <div className='row-start-2 col-span-2 text-blue-300'>Qty: {cartItemInfo.quantity}</div>
                            
                        </div>
                    })}
        </div>
        <div className="text-right">
            <p className={'text-xl '}>Total:</p> 
            <p className={'text-2xl font-bold'}>${calculateTotal()}</p>
        </div>
        <button className="bg-blue-500 self-end px-8 py-2 rounded-full text-white hover:bg-blue-700">Checkout</button>
    </div>
}