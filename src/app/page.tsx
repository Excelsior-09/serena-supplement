import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { ProductSections } from "@/components/ProductSections";
import { OrderForm } from "@/components/OrderForm";
import { StickyBar } from "@/components/StickyBar";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductSections />
      <OrderForm />
      <StickyBar />
    </>
  );
}
