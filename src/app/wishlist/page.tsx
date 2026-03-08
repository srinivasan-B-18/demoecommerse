"use client"

import Title from "@/common/Title"
import Image from "next/image"
import React, { useState } from "react"
import img from "@/assets/product1.webp"
import { Heart, ShoppingCart, Trash } from "lucide-react"

type WishlistItem = {
  id: string
  name: string
  price: number
  image: any
}

const Wishlist = () => {

  const [wishlist, setWishlist] = useState<WishlistItem[]>([
    {
      id: "1",
      name: "Regular Fit Paris Stretch Pique Polo Shirt",
      price: 8900,
      image: img
    }
  ])

  /* remove item */
  const removeItem = (id: string) => {
    const updated = wishlist.filter((item) => item.id !== id)
    setWishlist(updated)
  }

  return (
    <div className="mt-20 p-5 md:px-10 md:py-10 bg-gray-50 min-h-screen">

      <Title title="Your Wishlist" des="Products you love ❤️" />

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10">

        {wishlist.map((item) => (

          <div
            key={item.id}
            className="bg-white rounded-lg shadow-md p-4 flex flex-col gap-4 hover:shadow-lg transition"
          >

            {/* Product Image */}
            <Image
              src={item.image}
              alt={item.name}
              className="w-full h-[220px] object-cover rounded"
            />

            {/* Product Info */}
            <div className="flex flex-col gap-2">

              <p className="font-semibold text-sm">
                {item.name}
              </p>

              <p className="text-green-800 font-semibold text-lg">
                ₹{item.price}
              </p>

            </div>

            {/* Actions */}
            <div className="flex justify-between items-center mt-2">

              <button className="flex items-center gap-2 bg-green-800 text-white px-3 py-2 rounded hover:bg-green-900 text-sm">
                <ShoppingCart size={16}/>
                Add to Cart
              </button>

              <Trash
                size={18}
                onClick={() => removeItem(item.id)}
                className="text-red-600 cursor-pointer hover:scale-110"
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Wishlist