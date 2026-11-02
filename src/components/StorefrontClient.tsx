"use client";

import React, { useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import CatalogSection from "./CatalogSection";
import QuickStepShowcase from "./QuickStepShowcase";
import CompletedGallery from "./CompletedGallery";
import ReviewsSection from "./ReviewsSection";
import ExpertBlogSection from "./ExpertBlogSection";
import ContactsSection from "./ContactsSection";
import Footer from "./Footer";
import SlideOverCart from "./SlideOverCart";
import QuizModal from "./QuizModal";
import FastMeasurementModal from "./FastMeasurementModal";
import ProductCalculatorModal from "./ProductCalculatorModal";
import CookieBanner from "./CookieBanner";
import { ToastProvider } from "./ui/Toast";
import { CartProvider } from "@/context/CartContext";

interface StorefrontClientProps {
  products: any[];
  categories: any[];
  brands: any[];
  promotions: any[];
  reviews: any[];
  galleryItems: any[];
  blogPosts: any[];
  settings: any;
}

export default function StorefrontClient({
  products,
  categories,
  brands,
  promotions,
  reviews,
  galleryItems,
  blogPosts,
  settings,
}: StorefrontClientProps) {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isMeasurementOpen, setIsMeasurementOpen] = useState(false);
  const [activeCalculatorProduct, setActiveCalculatorProduct] = useState<any | null>(null);

  return (
    <CartProvider>
      <ToastProvider>
        <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#141413]">
          {/* Header */}
          <Header onOpenMeasurement={() => setIsMeasurementOpen(true)} />

          {/* Hero Section */}
          <Hero
            onOpenQuiz={() => setIsQuizOpen(true)}
            onOpenMeasurement={() => setIsMeasurementOpen(true)}
          />

          {/* Interactive Catalog */}
          <CatalogSection
            products={products}
            categories={categories}
            brands={brands}
            onOpenCalculator={(p) => setActiveCalculatorProduct(p)}
          />

          {/* Official Quick-Step Partnership & «Тихий дом» Underlayment Showcase */}
          <QuickStepShowcase />

          {/* Completed Works Portfolio in Cheboksary */}
          <CompletedGallery galleryItems={galleryItems} />

          {/* Real Customer Reviews */}
          <ReviewsSection reviews={reviews} />

          {/* Expert Blog & Advice */}
          <ExpertBlogSection posts={blogPosts} />

          {/* Contacts & Yandex Map */}
          <ContactsSection
            settings={settings}
            onOpenMeasurement={() => setIsMeasurementOpen(true)}
          />

          {/* Legal Footer */}
          <Footer settings={settings} />

          {/* Interactive Modals & Slide-Over Drawer */}
          <SlideOverCart />

          <QuizModal
            isOpen={isQuizOpen}
            onClose={() => setIsQuizOpen(false)}
          />

          <FastMeasurementModal
            isOpen={isMeasurementOpen}
            onClose={() => setIsMeasurementOpen(false)}
          />

          <ProductCalculatorModal
            product={activeCalculatorProduct}
            isOpen={Boolean(activeCalculatorProduct)}
            onClose={() => setActiveCalculatorProduct(null)}
          />

          {/* 152-ФЗ Cookie Banner */}
          <CookieBanner />
        </div>
      </ToastProvider>
    </CartProvider>
  );
}
