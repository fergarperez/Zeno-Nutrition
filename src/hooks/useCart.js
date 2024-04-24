"use client"
import { useContext } from "react";
import { CartContext } from "@/components/CartContext";

export function useCart() {
  const cart = useContext(CartContext);
  return cart;
}