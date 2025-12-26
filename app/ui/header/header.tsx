import Link from "next/link";
import Image from "next/image";
import CartIcon from "./cartIcon";

export default function Header(){
    return (
        <div className=" flex bg-blue-500 justify-evenly text-xl align-center">
            <Link className="hover:text-gray-300 py-5 px-15 " href="/">Home</Link>
            <Link className="hover:text-gray-300 py-5 px-15" href="/shop">Shop</Link>
            <CartIcon className=" hover:text-gray-300 py-5 px-15 ml-auto"/>
        </div>
    )
}