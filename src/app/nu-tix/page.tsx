import ProductList from "@/components/ProductList";
import Image from "next/image";
import { getSignedCloudFrontUrl } from "@/lib/cloudfront-signer";

const NickelodeonUniversePage = () => {
    const imageUrl = getSignedCloudFrontUrl("nu-hero.png");
    return (
        <div className="" >
            <div className="relative aspect-[3/1] mb-12" >
                <Image 
                    src={imageUrl} 
                    alt= "Nickelodeon Universe Image"
                    fill
                />
            </div>
            <ProductList />
        </div>
    )
}

export default NickelodeonUniversePage;