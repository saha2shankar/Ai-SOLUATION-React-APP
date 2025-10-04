import React from "react";

export function BrandColors() {
  return (
    <div className="p-8 bg-brand-background">
      <h2 className="text-2xl font-bold mb-6 text-brand-primary">
        Brand Colors
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ColorCard
          name="Primary"
          hex="#1E3A8A"
          description="Deep Blue"
          bgClass="bg-brand-primary"
          textClass="text-white"
        />
        <ColorCard
          name="Secondary"
          hex="#3B82F6"
          description="Bright Blue"
          bgClass="bg-brand-secondary"
          textClass="text-white"
        />
        <ColorCard
          name="Accent"
          hex="#FBBF24"
          description="Gold/Yellow"
          bgClass="bg-brand-accent"
          textClass="text-brand-primary"
        />
        <ColorCard
          name="Background"
          hex="#F3F4F6"
          description="Light Gray"
          bgClass="bg-brand-background"
          textClass="text-brand-primary"
          border
        />
      </div>
    </div>
  );
}

interface ColorCardProps {
  name: string;
  hex: string;
  description: string;
  bgClass: string;
  textClass: string;
  border?: boolean;
}

function ColorCard({
  name,
  hex,
  description,
  bgClass,
  textClass,
  border = false,
}: ColorCardProps) {
  return (
    <div
      className={`rounded-lg overflow-hidden shadow-md ${
        border ? "border border-gray-200" : ""
      }`}
    >
      <div className={`h-32 ${bgClass}`}></div>
      <div className="p-4 bg-white">
        <h3 className="font-bold text-lg">{name}</h3>
        <p className="text-sm text-gray-500">{description}</p>
        <p className="mt-1 font-mono text-sm">{hex}</p>
      </div>
    </div>
  );
}