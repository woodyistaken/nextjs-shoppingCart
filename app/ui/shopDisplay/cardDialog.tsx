"use client"

import { useShopDialog } from "@/app/contexts/shopDialogContext"
import Card from "../card"

export default function CardDialog(){
    const {open,product,closeDialog}=useShopDialog()
    if(open===false || product===undefined){
        return <></>
    }
    return <div onClick={closeDialog} className="w-full h-full fixed top-0 left-0 bg-black/60 flex justify-center items-center">
        <div className=" h-2/3 w-3/4 relative" onClick={(e)=>{e.stopPropagation()}}>
            <button className="bg-red-500 rounded-full absolute top-3 right-5 p-2 px-3 text-sm" onClick={closeDialog}>X</button>
            <Card itemInfo={product} extension={true}/>
        </div>
    </div>
}