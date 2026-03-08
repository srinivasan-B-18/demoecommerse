import Title from '@/common/Title'
import React from 'react'
import ProductCard from './ProductCard'
import img from "@/assets/product1.webp"

type ProductType = {
  _id: string
  name: string
  price: number
  offerPrice: number
  category: string
  stock: number
  colors: string[]
  sizes: string[]
  image: any
}

const products: ProductType[] = [
  {
    _id: "1",
    name: "Lacoste Classic Polo Shirt",
    price: 3500,
    offerPrice: 2999,
    category: "men",
    stock: 40,
    colors: ["white", "black", "green"],
    sizes: ["S", "M", "L", "XL"],
    image: img
  }
]

const Products = () => {
  return (
    <div className="p-5 md:p-10">
      <Title title={"our products"} des={"explore now"} />

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
        {products.map((product) => (
          <ProductCard key={product._id} data={product} />
        ))}
      </div>
    </div>
  )
}

export default Products