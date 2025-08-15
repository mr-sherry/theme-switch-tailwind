"use client";

import { usePathname } from "next/navigation";
import Header from "@/Components/Header/Header";
import Footer from "@/Components/Footer/Footer";
import Providers from "@/Components/theme/Providers";

export default function AppLayout({ children }) {
  const pathname = usePathname();
  const hideLayout = ["/login", "/signup"].includes(pathname);

  return (
    <>
      <Header />
      <main>{children}</main>
      {!hideLayout && <Footer />}
    </>
  );
}
