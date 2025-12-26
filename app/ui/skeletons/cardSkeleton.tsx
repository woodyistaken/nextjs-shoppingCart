
export default function CardSkeleton(){

    return <div className="flex flex-row bg-gray-500 h-80 p-5 gap-5 rounded-[30] ">
            <div className="w-1/3 border-boxitems-center bg-gray-200 animate-pulse  rounded-[30]">
            </div>
            <div className=" flex flex-col h-full w-2/3">
                <div className="bg-gray-100 animate-pulse w-3/4 h-6 animate-pulse rounded-[30]"></div>
                <br></br>
                <div className="flex gap-2 flex-col h-1/4 w-full">
                    <div className="bg-gray-100 animate-pulse flex-1 animate-pulse rounded-[30]"></div>
                    <div className="bg-gray-100 animate-pulse flex-1 animate-pulse rounded-[30]"></div>
                    <div className="bg-gray-100 animate-pulse flex-1 w-2/3 animate-pulse rounded-[30]"></div>
                </div>
                
                
            </div>
        </div>
}