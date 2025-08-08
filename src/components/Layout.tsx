import Header from "@/components/Header";
import TopBar from "./Topbar";
import FootBar from "./Footbar";
import Footer from "./Footer";
import Sidebar from "./sidebar";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
  <TopBar />
  <Header />

  <div className="flex flex-1 overflow-hidden">
    {/* Sidebar - fixed width */}
    <Sidebar className="w-64 flex-shrink-0" />

    {/* Main content - fills remaining space */}
    <main className="flex-1 overflow-x-hidden">
      {children}
    </main>
  </div>

  <Footer />
  <FootBar />
</div>

  );
}