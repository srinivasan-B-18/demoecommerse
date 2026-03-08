"use client"

import Title from "@/common/Title";
import React, { useState } from "react";
import img from "@/assets/product1.webp";
import Image from "next/image";
import { Heart, Minus, Plus, Trash } from "lucide-react";

type CartItem = {
  id: string;
  name: string;
  size: string;
  price: number;
  quantity: number;
  image: any;
};

const Cart = () => {

  const [cart, setCart] = useState<CartItem[]>([
    {
      id: "1",
      name: "Regular Fit Paris Stretch Pique Polo Shirt",
      size: "Size 5 - L",
      price: 8900,
      quantity: 1,
      image: img
    }
  ]);

  /* increase quantity */
  const increaseQty = (id: string) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updated);
  };

  /* decrease quantity */
  const decreaseQty = (id: string) => {
    const updated = cart.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCart(updated);
  };

  /* remove item */
  const removeItem = (id: string) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
  };

  /* total calculation */
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="mt-20 p-5 md:px-10 md:py-10 bg-gray-50 min-h-screen">

      <Title title="Your Cart List" des="Shop more products you love" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">

        {/* CART ITEMS */}
        <div className="md:col-span-2 flex flex-col gap-6">

          {cart.map((item) => (

            <div
              key={item.id}
              className="p-5 bg-white shadow-md rounded-lg flex flex-col md:flex-row gap-6"
            >

              {/* Image */}
              <Image
                src={item.image}
                alt="product"
                className="w-[140px] h-[140px] object-cover rounded"
              />

              {/* Product Details */}
              <div className="flex flex-col justify-between flex-1">

                <div className="flex flex-col gap-2 text-sm">

                  <p className="font-semibold">{item.name}</p>

                  <p className="text-gray-500">{item.size}</p>

                  <p className="text-green-800 font-semibold text-lg">
                    ₹{item.price}
                  </p>

                  {/* Quantity */}
                  <div className="flex items-center gap-4 border w-fit px-3 py-1 rounded">

                    <button onClick={() => decreaseQty(item.id)}>
                      <Minus size={16} />
                    </button>

                    <span className="font-medium">{item.quantity}</span>

                    <button onClick={() => increaseQty(item.id)}>
                      <Plus size={16} />
                    </button>

                  </div>

                </div>

                {/* Actions */}
                <div className="flex mt-3 justify-end md:flex-col gap-4 md:items-end">

                  <Trash
                    size={18}
                    onClick={() => removeItem(item.id)}
                    className="text-red-600 cursor-pointer hover:scale-110"
                  />

                  <Heart
                    size={18}
                    className="text-gray-400 cursor-pointer hover:text-red-500"
                  />

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white shadow-md rounded-lg p-6 h-fit">

          <h2 className="text-lg font-semibold mb-6">Order Summary</h2>

          <div className="flex justify-between text-sm mb-3">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>

          <div className="flex justify-between text-sm mb-3">
            <span>Shipping</span>
            <span className="text-green-700">Free</span>
          </div>

          <div className="border-t my-4"></div>

          <div className="flex justify-between font-semibold text-lg mb-6">
            <span>Total</span>
            <span>₹{subtotal}</span>
          </div>

          <button className="w-full bg-green-800 text-white py-3 rounded-lg hover:bg-green-900 transition">
            Proceed to Checkout
          </button>

        </div>

      </div>

    </div>
  );
};

export default Cart;