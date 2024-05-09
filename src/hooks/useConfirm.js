"use client"
import { ConfirmContext } from "@/components/ConfirmContext";
import { useContext } from "react";

export function useConfirm() {
  const confirm = useContext(ConfirmContext);
  return confirm;
}