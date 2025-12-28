import axios from "axios"
import ShopCard from "@/app/ui/shopDisplay/shopCard";
import { Product } from "@/app/lib/type";

export default async function ProductGrid(){
    const response = await axios.get('https://fakestoreapi.com/products');
    const cardData:Product[]=response.data
    return <div className="grid grid-cols-1 md:grid-cols-2 gap-10 m-10">
        {cardData.map((itemInfo:Product)=>{
            return <ShopCard key={itemInfo.id} itemInfo={itemInfo}/>
        })}
        
    </div>
}