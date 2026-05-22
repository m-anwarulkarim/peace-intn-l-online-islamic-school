"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Menu, Phone, X, GraduationCap } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { CiFacebook } from "react-icons/ci";
const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Teachers", href: "#teachers" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Navbar */}
      <div className="border-b border-sky-200/60 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-sm text-slate-700">
          <div className="hidden items-center gap-4 md:flex">
            <span className="flex items-center gap-1.5">
              <Phone className="h-4 w-4 text-sky-700" />
            </span>

            <span className="flex items-center gap-1.5">
              <Mail className="h-4 w-4 text-sky-700" />
            </span>
          </div>

          <p className="font-medium text-sky-900">
            Online Islamic Learning for Children Worldwide
          </p>

          <Link
            href="https://facebook.com"
            target="_blank"
            className="hidden items-center gap-1.5 transition hover:text-sky-700 md:flex"
          >
            <CiFacebook className="h-4 w-4" />
            Facebook
          </Link>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="border-b border-white/50 bg-white/80 shadow-[0_10px_35px_rgba(14,80,120,0.10)] backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-md">
              <Image
                src="/logo.png"
                alt="Peace Intn’l Online Islamic School"
                fill
                className="object-contain p-1.5"
                priority
              />
            </div>

            <div>
              <h1 className="text-base font-bold leading-tight text-slate-900 md:text-lg">
                Peace Intn’l
              </h1>
              <p className="text-xs font-medium text-sky-700">
                Online Islamic School
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm font-semibold text-slate-700 transition hover:text-sky-800"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <Button
              asChild
              className="rounded-full bg-sky-800 px-6 text-white shadow-lg shadow-sky-900/20 hover:bg-sky-900"
            >
              <Link href="#contact">
                <GraduationCap className="mr-2 h-4 w-4" />
                Enroll Now
              </Link>
            </Button>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="rounded-xl border border-sky-100 bg-white/80 p-2 text-slate-800 shadow-sm lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="border-t border-sky-100 bg-white/95 px-4 py-4 backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-sky-50 hover:text-sky-800"
                >
                  {item.label}
                </Link>
              ))}

              <Button
                asChild
                className="mt-3 rounded-full bg-sky-800 text-white hover:bg-sky-900"
              >
                <Link href="#contact" onClick={() => setOpen(false)}>
                  Enroll Now
                </Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
