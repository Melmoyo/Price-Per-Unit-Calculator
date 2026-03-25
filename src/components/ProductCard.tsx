import { X } from "lucide-react";
interface ProductCardProps {
  id: number;
  displayNumber: number;
  handleRemove: (id: number) => void;
}
const ProductCard = ({ id, displayNumber, handleRemove }: ProductCardProps) => {
  return (
    <>
      <div className=" max-w-2xl  bg-card rounded-lg p-4 mx-auto mb-4">
        <div className="grid grid-cols-3 gap-y-4 gap-x-2 ">
          <div className="col-span-3">
            <div className="flex justify-between ">
              <h2 className="text-secondary-foreground">
                Product {displayNumber}
              </h2>
              <span>
                <X
                  onClick={() => handleRemove(id)}
                  className="text-secondary-foreground hover:text-red-500 rounded-full hover:bg-red-500/20"
                />
              </span>
            </div>
          </div>
          <div className="col-span-3">
            <input
              type="text"
              placeholder="Product name (optional)"
              className="bg-background p-2 rounded-lg w-full"
            />
          </div>

          <div className="col-span-1">
            <input
              type="number"
              placeholder="0.00"
              className="bg-background p-2 rounded-lg w-full  "
            />
          </div>
          <div className="col-span-1">
            <input
              type="number"
              placeholder="500"
              className="bg-background p-2 rounded-lg w-full"
            />
          </div>
          <div className="col-span-1">
            <select className="bg-background p-2 rounded-lg w-full ">
              <option>g</option>
              <option>kg</option>
              <option>mL</option>
              <option>L</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
};
export default ProductCard;
