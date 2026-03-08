"use client"

import React, { useState } from "react"
import Image from "next/image"
import img from "@/assets/product1.webp"
import { Heart, ShoppingCart } from "lucide-react"

const Product = () => {

  const [size, setSize] = useState("")
  const [color, setColor] = useState("")

  const sizes = ["S", "M", "L", "XL"]
  const colors = ["Black", "White", "Green"]

  return (
    <div className="mt-20 px-5 md:px-10 grid md:grid-cols-2 gap-10">

      {/* Product Image */}
      <div className="bg-gray-100 p-5 rounded-lg">
        <Image
          src={img}
          alt="product"
          className="w-full h-[500px] object-cover rounded"
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-col gap-6">

        <h1 className="text-2xl font-semibold">
          Regular Fit Paris Stretch Pique Polo Shirt
        </h1>

        <div className="flex items-center gap-4">
          <p className="text-xl font-bold text-green-800">
            ₹8,900
          </p>
          <p className="line-through text-gray-400">
            ₹10,500
          </p>
        </div>

        <p className="text-gray-600 text-sm">
          Premium Lacoste polo shirt crafted from stretch pique fabric.
          Comfortable fit and breathable design for everyday wear.
        </p>

        {/* Size Selection */}
        <div>
          <p className="font-medium mb-2">Select Size</p>

          <div className="flex gap-3">

            {sizes.map((item) => (

              <button
                key={item}
                onClick={() => setSize(item)}
                className={`px-4 py-2 border rounded
                ${size === item ? "bg-green-800 text-white" : ""}`}
              >
                {item}
              </button>

            ))}

          </div>
        </div>

        {/* Color Selection */}
        <div>
          <p className="font-medium mb-2">Select Color</p>

          <div className="flex gap-3">

            {colors.map((item) => (

              <button
                key={item}
                onClick={() => setColor(item)}
                className={`px-4 py-2 border rounded
                ${color === item ? "bg-green-800 text-white" : ""}`}
              >
                {item}
              </button>

            ))}

          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-4">

          <button className="flex items-center gap-2 bg-green-800 text-white px-6 py-3 rounded hover:bg-green-900">
            <ShoppingCart size={18}/>
            Add to Cart
          </button>

          <button className="border p-3 rounded hover:bg-gray-100">
            <Heart size={20}/>
          </button>

        </div>

      </div>

    </div>
  )
}

export default Product