import { useState } from "react";
import ProductForm from "./components/ProductForm";

export interface Product {
  id: number;
  name?: string;
  price: number;
  quantity: number;
  unit: string;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  return (
    <>
      <ProductForm products={products} setProducts={setProducts} />
    </>
  );
}

export default App;
