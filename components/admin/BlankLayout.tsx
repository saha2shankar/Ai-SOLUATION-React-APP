import React from "react";

interface BlankLayoutProps {
  children: React.ReactNode;
}
const BlankLayout: React.FC<BlankLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="w-full p-6">{children}</main>
    </div>
  );
};

export default BlankLayout;
