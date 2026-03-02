import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    originalPrice: bigint;
    subcategory: string;
    name: string;
    isSale: boolean;
    colorHex: string;
    category: string;
    rating: number;
    isNew: boolean;
    price: bigint;
}
export interface CartItem {
    productId: bigint;
    quantity: bigint;
}
export interface backendInterface {
    addToCart(productId: bigint, quantity: bigint): Promise<void>;
    clearCart(): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getCart(): Promise<Array<CartItem>>;
    getCartItemCount(): Promise<bigint>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getNewArrivals(): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    getSaleProducts(): Promise<Array<Product>>;
    removeFromCart(productId: bigint): Promise<void>;
}
