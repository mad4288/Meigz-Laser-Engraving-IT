import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ShoppingCart, Upload, Trash2 } from "lucide-react";

const productsData = [
  {
    id: 1,
    name: "Custom Engraved Cutting Board",
    price: 45,
    image: "https://images.unsplash.com/photo-1604908176997-431dfc21e41b",
  },
  {
    id: 2,
    name: "Personalized Leather Wallet",
    price: 60,
    image: "https://images.unsplash.com/photo-1585386959984-a41552262a1c",
  },
  {
    id: 3,
    name: "Custom Metal Business Card",
    price: 35,
    image: "https://images.unsplash.com/photo-1556742031-c6961e8560b0",
  },
];

export default function CustomEngravingStore() {
  const [cart, setCart] = useState([]);
  const [customText, setCustomText] = useState("");
  const [customerName, setCustomerName] = useState("");

  const addToCart = (product) => {
    setCart([...cart, { ...product, customText }]);
    setCustomText("");
  };

  const removeFromCart = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="max-w-7xl mx-auto flex justify-between items-center mb-10">
        <div className="flex items-center gap-4">
          <img
            src="/logo.png"
            alt="Meigz Laser Engraving and IT Services Logo"
            className="h-14 w-auto object-contain"
          />
          <h1 className="text-3xl font-bold">
            Meigz Laser Engraving and IT Services
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <ShoppingCart />
          <span className="font-semibold">{cart.length}</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
        {productsData.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ scale: 1.03 }}
            className="rounded-2xl"
          >
            <Card className="rounded-2xl shadow-md">
              <CardContent className="p-4">
                <img
                  src={`${product.image}?auto=format&fit=crop&w=800&q=60`}
                  alt={product.name}
                  className="rounded-xl h-48 w-full object-cover mb-4"
                />
                <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
                <p className="mb-2 text-gray-600">${product.price}</p>
                <Textarea
                  placeholder="Enter engraving text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="mb-2"
                />
                <div className="flex gap-2">
                  <Button
                    className="w-full rounded-2xl"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </Button>
                  <Button variant="outline" className="rounded-2xl">
                    <Upload className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </main>

      <section className="max-w-4xl mx-auto mt-16 bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center border-b pb-2"
              >
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-600">
                    Engraving: {item.customText || "None"}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-semibold">${item.price}</span>
                  <Button
                    variant="ghost"
                    onClick={() => removeFromCart(index)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
            <div className="flex justify-between font-bold text-lg pt-4">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>
        )}
      </section>

      <section className="max-w-4xl mx-auto mt-10 bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Checkout</h2>
        <Input
          placeholder="Your Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="mb-4"
        />
        <Button className="w-full rounded-2xl">Proceed to Payment</Button>
      </section>

      <footer className="text-center mt-16 text-gray-500">
        © {new Date().getFullYear()} Meigz Laser Engraving and IT Services. All rights reserved.
      </footer>
    </div>
  );
}
