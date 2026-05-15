import AppFooter from "@/components/app-footer";
import ProductList from "@/components/product-list";

export default function Product() {

    // define variables products display list of products, prices
    const products = [
        { id: 1 , name: 'product 1', price: 10 },
        { id: 2 , name: 'product 2', price: 20 },
        { id: 3 , name: 'product 3', price: 30 },
    ];

    return (
        <div>
            <ProductList products={products}/> 
            <hr />
            <AppFooter title="Product" />
        </div>
    );
}