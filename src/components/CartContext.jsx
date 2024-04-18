"use client"
import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export function CartProvider({children}) {
  const [cart, setCart] = useState([]);
  const [firstRender, setFirstRender] = useState(false)

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart")) ?? []);
  }, [])

  useEffect(() => {
    if(firstRender) {
      localStorage.setItem("cart", JSON.stringify(cart))
    }
    setFirstRender(true)
  }, [cart])  

  function addToCart(product) {

    const prodIndex = cart.findIndex(item => item.id === product.id);

    if(prodIndex >= 0) {
      return;
    }

    const newCart = structuredClone(cart);
    newCart.push(product);
    setCart(newCart)
  }

  function clearCart() {
    setCart([]);
  }

  function removeItemFromCart(product) {
    setCart(cart.filter(item => item.id !== product.id))
  }

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      clearCart,
      removeItemFromCart
    }}>
    {children}
    </CartContext.Provider>
  )
}