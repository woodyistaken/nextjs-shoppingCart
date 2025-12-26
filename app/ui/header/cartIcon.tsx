import Link from "next/link"

type Props={
    className?:string
}

export default function CartIcon({className=""}:Props){
    return <Link href="/cart" className={className} >Cart</Link>
}