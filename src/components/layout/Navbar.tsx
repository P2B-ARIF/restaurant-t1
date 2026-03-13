"use client";

import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import {
  Facebook,
  Heart,
  Instagram,
  Menu,
  Twitter,
  Utensils,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "About", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      const carts = JSON.parse(localStorage.getItem("carts") || "[]");
      setWishlistCount(carts.length);
    };
    updateCount();
    window.addEventListener("wishlist-updated", updateCount);
    window.addEventListener("storage", updateCount);
    return () => {
      window.removeEventListener("wishlist-updated", updateCount);
      window.removeEventListener("storage", updateCount);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[rgba(201,168,76,0.15)] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex flex-col z-50"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <Image
            src="/logo/logo.png"
            alt="Logo"
            width={100}
            height={100}
            className="h-12 object-contain"
          />
          {/* <div className="flex items-baseline">
            <span className="font-display italic text-[#C9A84C] text-[28px] mr-1">
              La
            </span>
            <span className="font-display text-white text-[28px]">Maison</span>
          </div>
          <span className="text-[#8A6F2E] text-xs tracking-luxury uppercase -mt-1">
            Fine Dining Experience
          </span> */}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative font-body text-sm uppercase tracking-wide group transition-colors ${
                  isActive
                    ? "text-[#C9A84C]"
                    : "text-[#F5F0E8] hover:text-[#C9A84C]"
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-[#C9A84C] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Reserve Button */}
        <div className="hidden lg:flex items-center gap-4">
          <Link href="/favorites" className="relative group">
            <Heart className="size-5 text-[#C9A84C] group-hover:fill-[#C9A84C] transition-all" />
            <AnimatePresence>
              {wishlistCount > 0 && (
                <motion.span
                  key={wishlistCount}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute -top-2 -right-2 bg-gold text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-lg"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          <Link href="/reservation">
            <Button
              variant="secondary"
              className="border-[#C9A84C] text-black bg-[#E8C97A] hover:bg-linear-to-r hover:from-[#C9A84C] hover:to-[#E8C97A] hover:text-black hover:border-transparent rounded-none uppercase tracking-widest text-xs h-10 px-6 transition-all duration-300 group"
            >
              <Utensils className="w-4 h-4 mr-2 group-hover:text-black" />
              Reserve a Table
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-[#C9A84C] z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          <AnimatePresence mode="wait">
            {isMobileMenuOpen ? (
              <motion.div
                key="close"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                <X size={28} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ opacity: 0, rotate: 90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -90 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={28} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 bg-[#0A0A0A] z-40 lg:hidden overflow-y-auto h-screen"
          >
            <div className="flex flex-col items-center justify-center min-h-dvh pt-28 pb-12 px-4 w-full">
              <nav className="flex flex-col items-center gap-6 sm:gap-8 text-center w-full">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`font-display text-3xl sm:text-5xl transition-colors ${
                        pathname === link.href
                          ? "text-[#C9A84C]"
                          : "text-[#F5F0E8] hover:text-[#C9A84C]"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-10 flex flex-col items-center shrink-0"
              >
                <Link
                  href="/reservation"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button
                    variant="outline"
                    className="border-[#C9A84C] text-[#C9A84C] bg-transparent hover:bg-linear-to-r hover:from-[#C9A84C] hover:to-[#E8C97A] hover:text-black hover:border-transparent rounded-none uppercase tracking-widest text-xs sm:text-sm h-11 sm:h-12 px-6 sm:px-8 mb-8 sm:mb-12"
                  >
                    <Utensils className="w-4 h-4 mr-2" />
                    Reserve a Table
                  </Button>
                </Link>

                <div className="flex gap-6 mt-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8A6F2E] hover:text-[#C9A84C] transition-colors"
                  >
                    <Instagram size={24} />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8A6F2E] hover:text-[#C9A84C] transition-colors"
                  >
                    <Facebook size={24} />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8A6F2E] hover:text-[#C9A84C] transition-colors"
                  >
                    <Twitter size={24} />
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
