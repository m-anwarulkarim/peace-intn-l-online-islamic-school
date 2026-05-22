"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Globe2,
  GraduationCap,
  PlayCircle,
  Sparkles,
  Star,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SectionDivider from "../SectionDivider";

const stats = [
  { label: "Students", value: "500+", icon: Users },
  { label: "Years Experience", value: "10+", icon: GraduationCap },
  { label: "Online Classes", value: "Worldwide", icon: Globe2 },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 py-16 md:py-20 lg:py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Badge className="rounded-full border border-sky-200 bg-white/80 px-4 py-1.5 text-sky-800 shadow-sm backdrop-blur-md hover:bg-white">
            <Sparkles className="mr-2 h-4 w-4" />
            Trusted Online Islamic Learning Platform
          </Badge>

          <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
            শিশুদের জন্য প্রিমিয়াম
            <span className="mt-2 block bg-gradient-to-r from-sky-800 via-cyan-700 to-teal-600 bg-clip-text text-transparent">
              অনলাইন ইসলামিক শিক্ষা
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-700 md:text-lg">
            দেশি ও প্রবাসী শিশুদের জন্য কুরআন, হিফজ, নুরানি, নাজেরা, Spoken
            English, ইসলামি নাশিদ, আবৃত্তি ও প্রেজেন্টেশন শেখার সুন্দর অনলাইন
            প্ল্যাটফর্ম।
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-sky-800 px-7 text-base text-white shadow-lg shadow-sky-900/20 hover:bg-sky-900"
            >
              <Link href="#contact">
                ভর্তি হতে চাই
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-sky-200 bg-white/75 px-7 text-base text-slate-800 shadow-sm backdrop-blur-md hover:bg-white"
            >
              <Link href="#courses">
                <PlayCircle className="mr-2 h-5 w-5 text-sky-700" />
                কোর্স দেখুন
              </Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {["After Maktab", "Hifzul Quran", "Spoken English", "Nasheed"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-sky-100 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-md"
                >
                  {item}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="relative">
          <Card className="overflow-hidden rounded-[36px] border-white/60 bg-white/60 shadow-[0_30px_80px_rgba(14,80,120,0.18)] backdrop-blur-2xl">
            <CardContent className="p-3">
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-[28px]">
                <Image
                  src="/hero-image.png"
                  alt="Peace Intn’l Online Islamic School"
                  fill
                  priority
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/15 to-transparent" />

                <div className="absolute left-5 top-5">
                  <Badge className="rounded-full bg-white/90 px-4 py-1.5 text-sky-800 shadow-md hover:bg-white">
                    <Star className="mr-2 h-4 w-4 fill-sky-700 text-sky-700" />
                    Premium Learning
                  </Badge>
                </div>

                <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/20 bg-white/15 p-5 text-white shadow-xl backdrop-blur-xl">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-white/20 p-3">
                      <BookOpen className="h-6 w-6" />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold">
                        Quran & Modern Education
                      </h3>
                      <p className="text-sm text-white/80">
                        Hifz • Nurani • English • Presentation
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <Card
                  key={stat.label}
                  className="rounded-3xl border-white/60 bg-white/75 shadow-lg backdrop-blur-xl"
                >
                  <CardContent className="flex flex-col items-center p-4 text-center">
                    <div className="rounded-2xl bg-sky-100 p-2.5 text-sky-800">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h4 className="mt-2 text-lg font-black text-slate-900">
                      {stat.value}
                    </h4>

                    <p className="text-xs font-medium text-slate-600">
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
      <SectionDivider />
    </section>
  );
}
