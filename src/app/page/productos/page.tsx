import ClaureaShop from "@/components/section/productos/claurea-shop";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
    title: "Productos de cosmética natural",
    description:
        "Explora el catálogo Claurea: bálsamo labial, sérum para pestañas y cejas, y sérum capilar con ingredientes botánicos.",
    path: "/page/productos",
});

export default function Productos(){

    return(
        <>
            <ClaureaShop/>
        </>
    )
}
