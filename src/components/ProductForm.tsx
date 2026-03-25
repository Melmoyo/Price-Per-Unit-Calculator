import { Calculator, Plus } from "lucide-react";
import ProductCard from "./ProductCard";
import Results from "./Results";
import type { Product } from "../App";
import { useState } from "react";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
interface ProductFormProps {
  products: Product[];
  setProducts: (products: Product[]) => void;
}
const productSchema = z.object({
  name: z
    .string()
    .nonempty("Name is required")
    .refine((val) => /^[A-Za-z]+$/.test(val), {
      message: "Only letters allowed",
    }),
  price: z.number(),
  quantity: z.number(),
});
const formSchema = z.object({
  products:z.array(productSchema)
})
type productData = z.infer<typeof productSchema>;
type formData = z.infer<typeof formSchema>;
const ProductForm = ({ products, setProducts }: ProductFormProps) => {
   const form = useForm<formData>({
     resolver: zodResolver(formSchema),
     defaultValues:[{name:"",price:0,quantity:0}]
  });
  //const { fields,append,remove}=useFieldArray({control, name:"products"})

  
  const [count, setCount] = useState(1);
  const handleAddProduct = () => {
    setProducts([
      ...products,
      { id: count, name: "", unit: "", price: 0, quantity: 0 },
    ]);
    setCount((prev) => prev + 1);
  };
  const handleRemove = (id: number) => {
    setProducts(products.filter((product) => id != product.id));
  };
  return (
    <>
      <form>
        <div className="grid grid-cols-1  ">
          <div className="flex flex-col justify-center items-center gap-y-4">
            <Calculator size={50} />
            <h1 className="4xl font-semibold font-family-sans">
              Price per Unit
            </h1>
            <p>Find the best value instantly</p>

            <div>
              {products.map((product, index) => (
                <ProductCard
                  handleRemove={handleRemove}
                  key={product.id}
                  {...product}
                  displayNumber={index + 1}
                />
              ))}
            </div>
            <div className="max-w-2xl group">
              <button
                onClick={handleAddProduct}
                className="border border-dashed p-2 rounded-lg w-full group-hover:bg-primary/10  group-hover:text-primary flex"
              >
                <Plus /> Add Product
              </button>
            </div>
          </div>
        </div>
      </form>
      <div>
        <Results />
      </div>
    </>
  );
};
export default ProductForm;
