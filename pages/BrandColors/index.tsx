import React from "react";
import { BrandColors } from "../../components/BrandColors";
import { MainLayout } from "../../common/layouts";

export default function BrandColorsPage() {
  return (
    <MainLayout>
      <div className="container mx-auto py-12">
        <h1 className="text-4xl font-bold mb-8">Brand Color Palette</h1>
        <p className="text-lg mb-8">
          These are the official brand colors for Al-Solutions. Use these colors
          consistently across all marketing materials and digital products.
        </p>
        <BrandColors />
      </div>
    </MainLayout>
  );
}