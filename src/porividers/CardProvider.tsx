"use client";

import { useState } from "react";
import { CartContext } from "@/contexts/CardContext";

export default function CartProvider({ children }) {
  const [cartCount, setCartCount] = useState(0);

  return (
    <CartContext.Provider value={{ cartCount, setCartCount }}>
      {children}
    </CartContext.Provider>
  );
}