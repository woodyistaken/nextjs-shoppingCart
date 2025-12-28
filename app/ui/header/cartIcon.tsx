import Link from "next/link"
import CartItemCount from "./cartItemCount"

type Props={
    className?:string
}

export default function CartIcon({className=""}:Props){
    return <Link href="/cart" className={`${className} flex-rows flex gap-2`}>
        Cart
        <CartItemCount className=" "/>
        </Link>
        
}