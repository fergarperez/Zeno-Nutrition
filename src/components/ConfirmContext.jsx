"use client"
import { useState, createContext } from "react";

export const ConfirmContext = createContext();

export function ConfirmProvider({children}) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <ConfirmContext.Provider value={{
      isVisible,
      setIsVisible
    }}>
    {children}
    </ConfirmContext.Provider>
  )
}