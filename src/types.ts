export type ProductType = {
    productCode: string;
    productType: string;
    name: string;
    shortDescription: string;
    description: string;
    price: number;
    quantity: number;
    imageUrl: Record<string, string>;
}