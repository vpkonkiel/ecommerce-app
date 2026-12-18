import ProductList from "@/components/ProductList";
import Image from "next/image";

const NickelodeonUniversePage = () => {
    return (
        <div className="" >
            <div className="relative aspect-[3/1] mb-12" >
                <Image 
                    src="https://ecommerce-app-client-bucket.s3.us-east-2.amazonaws.com/nu-hero.png" 
                    alt= "Nickelodeon Universe Image"
                    fill
                />
            </div>
            <ProductList />
        </div>
    )
}

export default NickelodeonUniversePage;