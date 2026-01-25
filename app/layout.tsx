'use client'
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Toaster } from "sonner";
import Footer from "./components/Footer";

// We import Lenis dynamically inside the useEffect to prevent the SSR error
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  useEffect(() => {
    // 1️⃣ Client-side check
    // if (typeof window === "undefined") return;

    // Import Lenis only on the client
    const initLenis = async () => {
      const Lenis = (await import('@studio-freight/lenis')).default;
      
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1,
        easing: (t) => t,
      });

      let rafId: number;
      function raf(time: number) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);

      lenis.on('scroll', ScrollTrigger.update);

      // 2️⃣ GSAP Context
      const ctx = gsap.context(() => {
        // ... (Your animations stay here)
        gsap.from(".header", {
          y: -100,
          duration: 0.3,
          delay: 0.3,
          scrollTrigger: { trigger: ".header", start: "top top" },
        });

        // Skill loop (same as before)
        for (let i = 1; i <= 13; i++) {
          gsap.to(`.skill${i}`, {
            scrollTrigger: {
              trigger: `.skill${i}`,
              start: "top 90%",
              toggleActions: "restart none none reset",
            },
            opacity: 1,
            delay: 0.1 * i,
          });
        }
      });

      // 3️⃣ Anchor Scrolling
      const handleAnchorClick = (e: Event) => {
        const target = e.currentTarget as HTMLAnchorElement;
        const href = target.getAttribute("href");
        if (href?.startsWith("#")) {
          e.preventDefault();
          const destination = document.querySelector(href) as HTMLElement | null;
          if (destination) lenis.scrollTo(destination);
        }
      };

      const links = document.querySelectorAll("a[href^='#']");
      links.forEach((link) => link.addEventListener("click", handleAnchorClick));

      // 4️⃣ Return Cleanup inside the async init
      return () => {
        lenis.destroy();
        cancelAnimationFrame(rafId);
        ctx.revert();
        links.forEach((link) => link.removeEventListener("click", handleAnchorClick));
      };
    };

    const cleanupPromise = initLenis();

    // Final cleanup handle for React
    return () => {
      cleanupPromise.then(cleanup => {
        if (cleanup) cleanup();
      });
    };
  }, []);

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="relative w-full">
          <Toaster />
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}