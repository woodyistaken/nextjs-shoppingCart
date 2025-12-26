import CartDisplay from "../ui/cart/cartDisplay"
import Checkout from "../ui/cart/checkout"

export default function Page(){
    return <div className='grid grid-cols-[3fr_1fr]  bg-gray-200 '>
        <div className="h-[90vh]  flex flex-col p-10 gap-3 pt-5">
            <p className="text-black text-semibold text-xl">Your Cart</p>
            <CartDisplay className=" bg-black  rounded-[20]  overflow-y-scroll p-5"/>
        </div>
        <Checkout className="bg-white h-full  p-5 "/>
    </div>
}