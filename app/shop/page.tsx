import ProductGrid from "../ui/shopDisplay/productGrid";

import { Suspense } from "react";
import ProductGridSkeleton from "@/app/ui/skeletons/productGridSkeleton";

export default async function Page(){
    return<Suspense fallback={<ProductGridSkeleton/>}>
         <ProductGrid/>
    </Suspense>
}