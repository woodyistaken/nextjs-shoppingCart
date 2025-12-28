import { Product } from "@/app/lib/type"
import Image from "next/image"
import {AddRemoveItemButton,IncreaseItemButton,DecreaseItemButton,QuantityBox} from "@/app/ui/shopDisplay/itemInteractions"

type Props={
    itemInfo:Product,
    extension?:boolean,
}
export default function Card({itemInfo,extension=false}:Props){
    return <div className=" flex flex-row bg-gray-500  p-5 gap-5 rounded-[30] h-full w-full">
        <div className="w-1/3 p-5 relative bg-white rounded-[30]">
            <Image className="object-contain h-full w-full" width={56} height={56} src={itemInfo.image} alt={`Picture of a ${itemInfo.title}`}/>
            <div className="absolute bg-blue-300  -bottom-2 -right-2 p-2 flex items-center justify-center rounded-xl">
                <p className="text-black text-lg md:text-2xl font-semibold">
                    ${itemInfo.price}
                </p>
            </div>
        </div>
        <div className=" flex flex-col h-full w-2/3">
            <h1 className="text-xl line-clamp-1 w-2/3">{itemInfo.title}</h1>
            <br></br>
            <p className={`text-gray-300 text-sm ${extension?"line-clamp-20":"line-clamp-5"} w-full`}>{itemInfo.description}</p>
            <div className="self-start inline-block bg-[#8B5A2B] text-center p-2 mt-4 rounded-lg">
                <h1 className="text-sm font-medium text-gray-200">{itemInfo.category[0].toUpperCase()+itemInfo.category.slice(1)}</h1>
            </div>
            <div className=" mt-auto  flex flex-rows ">
                <div className="self-end text-lg ">
                    <span>Rating: </span>
                    {itemInfo.rating.rate} / 5.0 ({itemInfo.rating.count})
                </div>
                <div className="self-end grid grid-cols-4 w-1/3 gap-1 gap-y-2 ml-auto" onClick={(e)=>{e.stopPropagation()}}>
                    <DecreaseItemButton product={itemInfo} className="rounded-full bg-gray-300 hover:bg-gray-400 text-black border text-xl"/>
                    <QuantityBox className="col-span-2 rounded-[12]" product={itemInfo}/>
                    <IncreaseItemButton product={itemInfo} className="rounded-full bg-gray-300 hover:bg-gray-400 text-black border text-xl"/>
                    <AddRemoveItemButton product={itemInfo} className="col-start-1 -col-end-1 rounded-lg p-1"/>
                </div>
                
            </div>
        </div>
    </div>
}