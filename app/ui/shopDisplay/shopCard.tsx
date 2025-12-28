"use client"

import Card from "../card";
import { Product } from "@/app/lib/type";
import { useShopDialog } from "@/app/contexts/shopDialogContext";

type Props={
    itemInfo: Product
}

export default function ShopCard({itemInfo}:Props){
    const {changeProduct,openDialog,}=useShopDialog()
    function clickHandler(){
        changeProduct(itemInfo)
        openDialog()
    }
    return <div onClick={()=>{clickHandler()}}  >
            <Card itemInfo={itemInfo} ></Card>
        </div>
}