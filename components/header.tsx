'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCart } from '@/lib/cart-context';
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  Heart,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/lib/products';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const pathname = usePathname();

  const { cartCount, setIsCartOpen, setIsSearchOpen, wishlist } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 text-[13px] font-bold tracking-wide transition-colors ${
      active ? 'text-[#B87D2B]' : 'text-zinc-700 hover:text-zinc-950'
    }`;

  return (
    <header
      id="main-sticky-header"
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl border-zinc-200 shadow-[0_8px_30px_-14px_rgba(0,0,0,0.12)] py-3'
          : 'bg-white border-zinc-200 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 relative shrink-0">
              <Image
                src="/logo.svg"
                alt="Torch Carts Official Logo"
                width={40}
                height={40}
                className="w-10 h-10 object-contain group-hover:scale-[1.03] transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg sm:text-xl font-bold tracking-[0.04em] uppercase text-zinc-900">
                Torch <span className="text-[#B87D2B]">Carts</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 mt-1">
                Vapor Atelier
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            <Link href="/" className={navLinkClass(pathname === '/')}>
              Home
            </Link>

            <Link href="/about" className={navLinkClass(pathname === '/about')}>
              About
            </Link>

            {/* Shop Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCategoryDropdownOpen(true)}
              onMouseLeave={() => setCategoryDropdownOpen(false)}
            >
              <div className="flex items-center gap-1">
                <Link
                  href="/shop"
                  className={navLinkClass(pathname === '/shop' || pathname.startsWith('/shop/'))}
                >
                  Shop
                </Link>
                <button
                  type="button"
                  onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                  className="text-zinc-500 hover:text-[#B87D2B] transition-colors p-0.5 focus:outline-none"
                  aria-label="Toggle shop categories dropdown"
                  aria-expanded={categoryDropdownOpen}
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      categoryDropdownOpen ? 'rotate-180 text-[#B87D2B]' : ''
                    }`}
                  />
                </button>
              </div>

              {categoryDropdownOpen && (
                <div className="absolute top-full left-0 w-68 pt-3 z-50">
                  <div className="bg-white border border-zinc-200 rounded-lg shadow-[0_20px_40px_-14px_rgba(0,0,0,0.14)] py-2 overflow-hidden">
                    <Link
                      href="/shop"
                      className="px-4 py-2.5 hover:bg-zinc-50 flex items-center justify-between text-xs font-bold uppercase tracking-[0.12em] text-[#B87D2B] transition-colors border-b border-zinc-200"
                      onClick={() => setCategoryDropdownOpen(false)}
                    >
                      <span>All Collections</span>
                      <span className="text-[10px] text-zinc-500">Browse</span>
                    </Link>
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/shop/${cat.id}`}
                        className="px-4 py-2.5 hover:bg-zinc-50 flex items-center justify-between text-[13px] font-bold text-zinc-800 hover:text-[#B87D2B] transition-colors"
                        onClick={() => setCategoryDropdownOpen(false)}
                      >
                        <span className="truncate">{cat.name}</span>
                        <span className="text-[11px] tabular-nums text-zinc-500">
                          {cat.itemCount}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/shipping-policy"
              className={navLinkClass(pathname === '/shipping-policy')}
            >
              Shipping Policy
            </Link>

            <Link href="/contact" className={navLinkClass(pathname === '/contact')}>
              Contact
            </Link>
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-zinc-700 hover:text-[#B87D2B] transition-colors rounded-md hover:bg-zinc-100 focus:outline-none"
              aria-label="Search products"
              id="header-search-btn"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link
              href="/shop?filter=wishlist"
              className="p-2 text-zinc-700 hover:text-[#B87D2B] transition-colors rounded-md hover:bg-zinc-100 relative hidden sm:inline-flex"
              aria-label="Wishlist"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#B87D2B]" />
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative px-2.5 py-2 text-zinc-800 hover:text-[#B87D2B] transition-colors rounded-md hover:bg-zinc-100 inline-flex items-center gap-1.5 focus:outline-none"
              aria-label="Shopping Cart"
              id="header-cart-btn"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              <span className="text-xs font-bold tabular-nums text-[#B87D2B]">{cartCount}</span>
            </button>

            <Link
              href="/shop"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] px-4 py-2.5 rounded-md transition-colors whitespace-nowrap shrink-0"
              id="header-order-now-cta"
            >
              <span>Order Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-800 hover:text-[#B87D2B] lg:hidden border border-zinc-200 rounded-md bg-zinc-50"
              aria-label="Toggle mobile menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-zinc-200 px-5 py-6 mt-3">
          <nav className="flex flex-col gap-1 text-sm font-bold">
            <Link
              href="/"
              className={`py-2.5 border-b border-zinc-100 ${
                pathname === '/' ? 'text-[#B87D2B]' : 'text-zinc-800 hover:text-zinc-950'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`py-2.5 border-b border-zinc-100 ${
                pathname === '/about' ? 'text-[#B87D2B]' : 'text-zinc-800 hover:text-zinc-950'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>

            <div className="py-2.5 border-b border-zinc-100">
              <Link
                href="/shop"
                className="text-[#B87D2B] font-bold flex items-center justify-between"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Shop All Products</span>
                <span className="text-[11px] text-zinc-500">Catalog</span>
              </Link>
              <div className="pl-3 mt-2.5 space-y-2 border-l border-zinc-200">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/shop/${cat.id}`}
                    className="flex items-center justify-between py-1 text-xs text-zinc-600 hover:text-[#B87D2B]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[11px] text-zinc-500">{cat.itemCount}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/shipping-policy"
              className={`py-2.5 border-b border-zinc-100 ${
                pathname === '/shipping-policy' ? 'text-[#B87D2B]' : 'text-zinc-800 hover:text-zinc-950'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Shipping Policy
            </Link>

            <Link
              href="/contact"
              className={`py-2.5 border-b border-zinc-100 ${
                pathname === '/contact' ? 'text-[#B87D2B]' : 'text-zinc-800 hover:text-zinc-950'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>

            <div className="grid grid-cols-2 gap-2.5 pt-4">
              <Link
                href="/cart"
                className="text-center border border-zinc-300 text-zinc-800 hover:border-[#B87D2B] hover:text-[#B87D2B] font-bold text-xs uppercase tracking-[0.1em] py-3 rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                View Cart ({cartCount})
              </Link>
              <Link
                href="/checkout"
                className="text-center bg-[#B87D2B] hover:bg-[#9F6A21] text-white font-bold text-xs uppercase tracking-[0.1em] py-3 rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Checkout
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
