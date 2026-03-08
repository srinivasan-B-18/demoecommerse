import Image from "next/image";
import React from "react";

type ProductType = {
  _id: string;
  name: string;
  price: number;
  offerPrice: number;
  category: string;
  stock: number;
  colors: string[];
  sizes: string[];
  image: any;
};

const ProductCard = ({ data }: { data: ProductType }) => {
  const discount = Math.round(((data.price - data.offerPrice) / data.price) * 100);

  return (
    <div>
        <div className="shadow-md">
            <div>
                <Image src={data.image} alt={data.name}/>
            </div>
            <div className="p-3 bg-gray-50">
                <h1 className="text-sm font-semibold">{data.name}</h1>
                <div className="flex justify-between gap-3 mt-2">
                    <p className="text-sm font-semibold text-green-900">Rs.{data.price}</p>
                    <p className="text-sm font-semibold text-gray-900">Off% {discount}</p>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ProductCard; 