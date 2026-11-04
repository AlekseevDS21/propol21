import React from "react";
import { prisma } from "@/lib/prisma";
import StorefrontClient from "@/components/StorefrontClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [
    products,
    categories,
    brands,
    promotions,
    reviews,
    galleryItems,
    blogPosts,
    settings,
  ] = await Promise.all([
    prisma.product.findMany({
      include: { category: true, brand: true },
      orderBy: [
        { category: { orderIndex: "asc" } },
        { createdAt: "desc" },
      ],
    }),
    prisma.category.findMany({
      orderBy: { orderIndex: "asc" },
    }),
    prisma.brand.findMany({
      orderBy: { name: "asc" },
    }),
    prisma.promotion.findMany({
      where: { isActive: true },
      orderBy: { priority: "asc" },
    }),
    prisma.review.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.galleryItem.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.blogPost.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.siteSettings.findUnique({
      where: { id: "default" },
    }),
  ]);

  return (
    <StorefrontClient
      products={products}
      categories={categories}
      brands={brands}
      promotions={promotions}
      reviews={reviews}
      galleryItems={galleryItems}
      blogPosts={blogPosts}
      settings={settings}
    />
  );
}
