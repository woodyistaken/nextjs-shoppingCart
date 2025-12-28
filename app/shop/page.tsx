import ProductGrid from "../ui/shopDisplay/productGrid";
import CardDialog from "../ui/shopDisplay/cardDialog";
import { ShopDialogProvider } from "../contexts/shopDialogContext";

import { Suspense } from "react";
import ProductGridSkeleton from "@/app/ui/skeletons/productGridSkeleton";


export default async function Page(){
    return<ShopDialogProvider>
        <Suspense fallback={<ProductGridSkeleton/>}>
            <ProductGrid/>
        </Suspense>
        <CardDialog/>
    </ShopDialogProvider>
}