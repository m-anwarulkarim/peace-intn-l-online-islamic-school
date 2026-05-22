"use client";

import Image from "next/image";
import Link from "next/link";
import { GraduationCap, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { CiFacebook, CiYoutube } from "react-icons/ci";

const quickLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Courses",
    href: "#courses",
  },
  {
    label: "Teachers",
    href: "#teachers",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

const courses = [
  "After Maktab",
  "Nurani & Nazera",
  "Hifzul Quran",
  "Spoken English",
  "Islamic Nasheed",
  "Presentation Course",
];

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-sky-100 bg-white/70 backdrop-blur-2xl">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 lg:grid-cols-4">
          {/* Logo & About */}
          <div>
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-md">
                <Image
                  src="/logo.png"
                  alt="Peace Islamic School"
                  fill
                  className="object-contain p-1.5"
                />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Peace Intn’l
                </h2>

                <p className="text-sm font-medium text-sky-700">
                  Online Islamic School
                </p>
              </div>
            </Link>

            <p className="mt-5 text-sm leading-7 text-slate-600">
              Online Islamic & academic learning platform for children
              worldwide. Quran, Hifz, Spoken English, Islamic Nasheed and more.
            </p>

            {/* Social */}
            <div className="mt-6 flex items-center gap-3">
              <Link
                href="/"
                className="rounded-xl border border-sky-100 bg-white p-2.5 text-slate-700 shadow-sm transition hover:bg-sky-700 hover:text-white"
              >
                <CiFacebook className="h-4 w-4" />
              </Link>

              <Link
                href="/"
                className="rounded-xl border border-sky-100 bg-white p-2.5 text-slate-700 shadow-sm transition hover:bg-red-600 hover:text-white"
              >
                <CiYoutube className="h-4 w-4" />
              </Link>

              <Link
                href="/"
                className="rounded-xl border border-sky-100 bg-white p-2.5 text-slate-700 shadow-sm transition hover:bg-sky-500 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-slate-900">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-slate-600 transition hover:translate-x-1 hover:text-sky-700"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-slate-900">
              Our Courses
            </h3>

            <div className="flex flex-col gap-3">
              {courses.map((course) => (
                <div
                  key={course}
                  className="flex items-center gap-2 text-sm font-medium text-slate-600"
                >
                  <GraduationCap className="h-4 w-4 text-sky-700" />
                  {course}
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-slate-900">
              Contact Us
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 text-sky-700" />

                <div>
                  <p className="text-sm font-semibold text-slate-800">Phone</p>

                  <p className="text-sm text-slate-600">+880 1XXX-XXXXXX</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 text-sky-700" />

                <div>
                  <p className="text-sm font-semibold text-slate-800">Email</p>

                  <p className="text-sm text-slate-600">
                    peaceislamicschool@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 text-sky-700" />

                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Location
                  </p>

                  <p className="text-sm text-slate-600">
                    Bangladesh & Worldwide Online Classes
                  </p>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6 space-y-3">
              <Input
                type="email"
                placeholder="Enter your email"
                className="border-sky-100 bg-white/80"
              />

              <Button className="w-full rounded-xl bg-sky-800 hover:bg-sky-900">
                Subscribe Now
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-sky-100" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <p className="text-sm text-slate-600">
            © 2026 Peace Intn’l Online Islamic School. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Designed with care for Islamic education ✨
          </p>
        </div>
      </div>
    </footer>
  );
}
