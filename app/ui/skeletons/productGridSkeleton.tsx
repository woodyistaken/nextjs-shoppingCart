import CardSkeleton from "@/app/ui/skeletons/cardSkeleton"

export default function ProductGridSkeleton(){
         return <div className="grid grid-cols-1 md:grid-cols-2 grid-rows-3 gap-10 m-10">
            {Array.from({ length: 6 }).map((_,i)=>{
                return <CardSkeleton key={i}/>
            })}
        </div>
}