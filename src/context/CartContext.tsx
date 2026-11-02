"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface CartItem {
  id: string;
  title: string;
  sku: string;
  pricePerSqm: number;
  packSqm: number;
  packsCount: number;
  totalSqm: number;
  subtotal: number;
  textureImage?: string;
  interiorImage?: string;
  isEligibleForFreeInstall: boolean;
  categorySlug?: string;
}

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: any, sqm: number, reservePercentage?: number) => void;
  removeItem: (id: string) => void;
  updatePacks: (id: string, packs: number) => void;
  clearCart: () => void;
  totalSqm: number;
  totalPacks: number;
  totalPrice: number;
  eligibleSqm: number;
  isFreeInstallationUnlocked: boolean;
  sqmNeededForFreeInstallation: number;
  hasLinoleum: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("propol21_cart");
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Cart localStorage error:", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem("propol21_cart", JSON.stringify(items));
      } catch (e) {
        console.error("Failed to save cart to localStorage", e);
      }
    }
  }, [items, isLoaded]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addItem = (product: any, requestedSqm: number, reservePercentage: number = 5) => {
    const packSize = Number(product.packSqm) || 1;
    const requiredSqmWithReserve = requestedSqm * (1 + reservePercentage / 100);
    const packsCount = Math.max(1, Math.ceil(requiredSqmWithReserve / packSize));
    const exactTotalSqm = +(packsCount * packSize).toFixed(2);
    const subtotal = Math.round(exactTotalSqm * Number(product.pricePerSqm));

    setItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.id === product.id);
      if (existingIndex > -1) {
        const next = [...prev];
        const newPacks = next[existingIndex].packsCount + packsCount;
        const newSqm = +(newPacks * packSize).toFixed(2);
        next[existingIndex] = {
          ...next[existingIndex],
          packsCount: newPacks,
          totalSqm: newSqm,
          subtotal: Math.round(newSqm * Number(product.pricePerSqm)),
        };
        return next;
      }

      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          sku: product.sku,
          pricePerSqm: Number(product.pricePerSqm),
          packSqm: packSize,
          packsCount,
          totalSqm: exactTotalSqm,
          subtotal,
          textureImage: product.textureImage,
          interiorImage: product.interiorImage,
          isEligibleForFreeInstall: Boolean(product.isEligibleForFreeInstall),
          categorySlug: product.category?.slug,
        },
      ];
    });

    setIsOpen(true);
  };

  const updatePacks = (id: string, packs: number) => {
    if (packs <= 0) {
      removeItem(id);
      return;
    }

    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const totalSqm = +(packs * item.packSqm).toFixed(2);
          const subtotal = Math.round(totalSqm * item.pricePerSqm);
          return { ...item, packsCount: packs, totalSqm, subtotal };
        }
        return item;
      })
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setItems([]);

  // Computed values
  const totalSqm = +items.reduce((acc, it) => acc + it.totalSqm, 0).toFixed(2);
  const totalPacks = items.reduce((acc, it) => acc + it.packsCount, 0);
  const totalPrice = items.reduce((acc, it) => acc + it.subtotal, 0);

  // Eligible for free installation (Laminate & SPC Quartz Vinyl)
  const eligibleSqm = +items
    .filter((it) => it.isEligibleForFreeInstall)
    .reduce((acc, it) => acc + it.totalSqm, 0)
    .toFixed(2);

  const isFreeInstallationUnlocked = eligibleSqm >= 50;
  const sqmNeededForFreeInstallation = Math.max(0, +(50 - eligibleSqm).toFixed(1));
  const hasLinoleum = items.some((it) => it.categorySlug === "linoleum");

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        addItem,
        removeItem,
        updatePacks,
        clearCart,
        totalSqm,
        totalPacks,
        totalPrice,
        eligibleSqm,
        isFreeInstallationUnlocked,
        sqmNeededForFreeInstallation,
        hasLinoleum,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
