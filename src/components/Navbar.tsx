"use client";

import { useContext } from "react";
import { CartContext } from "@/contexts/CardContext";

export default function Navbar() {
  const { cartCount } = useContext(CartContext);

  return <h2>Cart: {cartCount}</h2>;
}