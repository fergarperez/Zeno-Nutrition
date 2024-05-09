"use client"
import { createContext, useEffect, useState } from "react";
import AddToCart from "./AddToCart";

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
      const newCart = structuredClone(cart);
      newCart[prodIndex].cantidad += 1;
      return setCart(newCart);
    }

    const newCart = structuredClone(cart);
    newCart.push({
      ...product,
      cantidad: 1
    });
    setCart(newCart)
  }

  function addManyToCart(product) {

    const prodIndex = cart.findIndex(item => item.id === product.id);

    if(prodIndex >= 0) {
      const newCart = structuredClone(cart);
      newCart[prodIndex].cantidad += product.cantidad;
      return setCart(newCart);
    }

    const newCart = structuredClone(cart);
    newCart.push({
      ...product
    });
    setCart(newCart)
  }

  function clearCart() {
    setCart([]);
  }

  function removeQuantityToItem(product) {
    const prodIndex = cart.findIndex(item => item.id === product.id);

    if(prodIndex >= 0) {
      const newCart = structuredClone(cart)
      if(newCart[prodIndex].cantidad === 1) return;
      newCart[prodIndex].cantidad -= 1;
      return setCart(newCart)
    }

    return;
  }

  function removeItemFromCart(product) {
    setCart(cart.filter(item => item.id !== product.id))
  }

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      addManyToCart,
      clearCart,
      removeItemFromCart,
      removeQuantityToItem
    }}>
    {children}
    </CartContext.Provider>
  )
}