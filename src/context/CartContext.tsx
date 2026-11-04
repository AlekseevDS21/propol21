"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from "react";

export type CartItemType =
  | "FLOORING"
  | "UNDERLAYMENT"
  | "SKIRTING"
  | "CORNER"
  | "CONNECTOR"
  | "ENDCAP"
  | "THRESHOLD"
  | "LINOLEUM_CUT";

export interface CartItem {
  id: string; // unique item id (could be product.id + roomName or uuid)
  productId?: string;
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
  roomName: string;
  itemType?: CartItemType;
  metadata?: {
    length?: number;
    width?: number;
    perimeter?: number;
    rollWidth?: number;
    linearMeters?: number;
    reservePercent?: number;
  };
}

export interface RoomSummary {
  name: string;
  flooringArea: number;
  totalSqm: number;
  totalPrice: number;
  itemsCount: number;
}

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (
    product: any,
    sqm: number,
    reservePercentage?: number,
    roomName?: string,
    itemType?: CartItemType,
    metadata?: CartItem["metadata"]
  ) => void;
  addAccessoriesKit: (
    roomName: string,
    kitItems: Array<{
      title: string;
      sku: string;
      pricePerUnit: number;
      unitName: string;
      quantity: number;
      itemType: CartItemType;
      image?: string;
    }>
  ) => void;
  removeItem: (id: string) => void;
  removeRoom: (roomName: string) => void;
  updatePacks: (id: string, packs: number) => void;
  clearCart: () => void;
  totalSqm: number;
  totalPacks: number;
  totalPrice: number;
  eligibleSqm: number;
  freeInstallMinSqm: number;
  isFreeInstallationUnlocked: boolean;
  sqmNeededForFreeInstallation: number;
  installationSavings: number;
  hasLinoleum: boolean;
  rooms: string[];
  roomSummaries: RoomSummary[];
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const DEFAULT_ROOM_PRESETS = [
  "Гостиная",
  "Спальня",
  "Кухня",
  "Детская",
  "Прихожая",
  "Коридор",
  "Кабинет",
  "Балкон",
];

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("propol21_cart_v2");
      if (saved) return JSON.parse(saved);
      // Legacy fallback
      const legacy = localStorage.getItem("propol21_cart");
      if (legacy) {
        const parsed = JSON.parse(legacy);
        return parsed.map((it: any) => ({
          ...it,
          roomName: it.roomName || "Гостиная",
          itemType: it.itemType || "FLOORING",
        }));
      }
    } catch (e) {
      console.error("Cart localStorage error:", e);
    }
    return [];
  });

  const [isOpen, setIsOpen] = useState(false);
  const freeInstallMinSqm = 50.0;

  // Save to localStorage whenever items change
  useEffect(() => {
    try {
      localStorage.setItem("propol21_cart_v2", JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save cart", e);
    }
  }, [items]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addItem = (
    product: any,
    requestedSqm: number,
    reservePercentage: number = 5,
    roomName: string = "Гостиная",
    itemType: CartItemType = "FLOORING",
    metadata?: CartItem["metadata"]
  ) => {
    const packSize = Number(product.packSqm) || 1;
    const isLinoleum =
      product.category?.slug === "linoleum" || itemType === "LINOLEUM_CUT";

    let packsCount = 1;
    let exactTotalSqm = requestedSqm;
    let subtotal = 0;

    if (isLinoleum && metadata?.linearMeters && metadata?.rollWidth) {
      exactTotalSqm = +(metadata.rollWidth * metadata.linearMeters).toFixed(2);
      subtotal = Math.round(exactTotalSqm * Number(product.pricePerSqm));
      packsCount = 1;
    } else {
      const requiredWithReserve = requestedSqm * (1 + reservePercentage / 100);
      packsCount = Math.max(1, Math.ceil(requiredWithReserve / packSize));
      exactTotalSqm = +(packsCount * packSize).toFixed(2);
      subtotal = Math.round(exactTotalSqm * Number(product.pricePerSqm));
    }

    const itemId = `${product.id || product.sku}__${roomName}__${itemType}`;

    setItems((prev) => {
      const existingIdx = prev.findIndex((i) => i.id === itemId);
      if (existingIdx > -1) {
        const next = [...prev];
        const newPacks = next[existingIdx].packsCount + packsCount;
        const newSqm = +(newPacks * packSize).toFixed(2);
        next[existingIdx] = {
          ...next[existingIdx],
          packsCount: newPacks,
          totalSqm: newSqm,
          subtotal: Math.round(newSqm * Number(product.pricePerSqm)),
          metadata: { ...next[existingIdx].metadata, ...metadata },
        };
        return next;
      }

      const newItem: CartItem = {
        id: itemId,
        productId: product.id,
        title: product.title,
        sku: product.sku || "N/A",
        pricePerSqm: Number(product.pricePerSqm),
        packSqm: packSize,
        packsCount,
        totalSqm: exactTotalSqm,
        subtotal,
        textureImage: product.textureImage,
        interiorImage: product.interiorImage,
        isEligibleForFreeInstall: Boolean(product.isEligibleForFreeInstall),
        categorySlug: product.category?.slug,
        roomName: roomName || "Гостиная",
        itemType,
        metadata: {
          reservePercent: reservePercentage,
          ...metadata,
        },
      };

      return [...prev, newItem];
    });

    setIsOpen(true);
  };

  const addAccessoriesKit = (
    roomName: string,
    kitItems: Array<{
      title: string;
      sku: string;
      pricePerUnit: number;
      unitName: string;
      quantity: number;
      itemType: CartItemType;
      image?: string;
    }>
  ) => {
    setItems((prev) => {
      const next = [...prev];
      kitItems.forEach((kit) => {
        const itemId = `acc__${kit.sku}__${roomName}`;
        const existingIdx = next.findIndex((i) => i.id === itemId);
        const subtotal = Math.round(kit.quantity * kit.pricePerUnit);

        const accessoryItem: CartItem = {
          id: itemId,
          title: kit.title,
          sku: kit.sku,
          pricePerSqm: kit.pricePerUnit,
          packSqm: 1,
          packsCount: kit.quantity,
          totalSqm: kit.quantity,
          subtotal,
          textureImage: kit.image,
          isEligibleForFreeInstall: false,
          roomName,
          itemType: kit.itemType,
        };

        if (existingIdx > -1) {
          next[existingIdx] = accessoryItem;
        } else {
          next.push(accessoryItem);
        }
      });
      return next;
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

  const removeRoom = (roomName: string) => {
    setItems((prev) => prev.filter((i) => i.roomName !== roomName));
  };

  const clearCart = () => setItems([]);

  // Computed Values
  const totalSqm = useMemo(
    () => +items.reduce((acc, it) => acc + (it.itemType === "FLOORING" || it.itemType === "LINOLEUM_CUT" ? it.totalSqm : 0), 0).toFixed(2),
    [items]
  );

  const totalPacks = useMemo(
    () => items.reduce((acc, it) => acc + it.packsCount, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((acc, it) => acc + it.subtotal, 0),
    [items]
  );

  // Eligible for free installation (Laminate & Quartz-Vinyl flooring across ALL rooms)
  const eligibleSqm = useMemo(
    () =>
      +items
        .filter((it) => it.isEligibleForFreeInstall && it.itemType === "FLOORING")
        .reduce((acc, it) => acc + it.totalSqm, 0)
        .toFixed(2),
    [items]
  );

  const isFreeInstallationUnlocked = eligibleSqm >= freeInstallMinSqm;
  const sqmNeededForFreeInstallation = Math.max(
    0,
    +(freeInstallMinSqm - eligibleSqm).toFixed(1)
  );

  // Approximate installation market cost in Cheboksary: 300-350 ₽/м², minimum 15 000 ₽
  const installationSavings = useMemo(() => {
    if (!isFreeInstallationUnlocked) return 0;
    return Math.max(15000, Math.round(eligibleSqm * 350));
  }, [isFreeInstallationUnlocked, eligibleSqm]);

  const hasLinoleum = useMemo(
    () =>
      items.some(
        (it) => it.categorySlug === "linoleum" || it.itemType === "LINOLEUM_CUT"
      ),
    [items]
  );

  const rooms = useMemo(() => {
    const set = new Set<string>();
    items.forEach((it) => {
      if (it.roomName) set.add(it.roomName);
    });
    return Array.from(set);
  }, [items]);

  const roomSummaries = useMemo<RoomSummary[]>(() => {
    return rooms.map((room) => {
      const roomItems = items.filter((i) => i.roomName === room);
      const flooringArea = +roomItems
        .filter((i) => i.itemType === "FLOORING" || i.itemType === "LINOLEUM_CUT")
        .reduce((sum, i) => sum + i.totalSqm, 0)
        .toFixed(2);
      const totalSqm = +roomItems.reduce((sum, i) => sum + i.totalSqm, 0).toFixed(2);
      const totalPrice = roomItems.reduce((sum, i) => sum + i.subtotal, 0);

      return {
        name: room,
        flooringArea,
        totalSqm,
        totalPrice,
        itemsCount: roomItems.length,
      };
    });
  }, [rooms, items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        addItem,
        addAccessoriesKit,
        removeItem,
        removeRoom,
        updatePacks,
        clearCart,
        totalSqm,
        totalPacks,
        totalPrice,
        eligibleSqm,
        freeInstallMinSqm,
        isFreeInstallationUnlocked,
        sqmNeededForFreeInstallation,
        installationSavings,
        hasLinoleum,
        rooms,
        roomSummaries,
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
