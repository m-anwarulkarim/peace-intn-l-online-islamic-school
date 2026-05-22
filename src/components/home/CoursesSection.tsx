"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SectionDivider from "../SectionDivider";

const courses = [
  {
    title: "After Maktab Course",
    description:
      "প্রবাসী বাঙালি ও বিশ্বের যেকোন দেশের শিশুদের জন্য সুন্দর অনলাইন আফটার মকতব কোর্স।",
    image:
      "https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1200&auto=format&fit=crop",
    href: "/courses/after-maktab-course",
  },
  {
    title: "Nurani & Nazera",
    description:
      "দেশীয় শিশুদের জন্য শুদ্ধ কুরআন শিক্ষার নুরানি ও নাজেরা কোর্স।",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
    href: "/courses/nurani-nazera",
  },
  {
    title: "Hifzul Quran",
    description: "দেশি ও প্রবাসী সকল স্টুডেন্টদের জন্য হিফজুল কুরআন কোর্স।",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop",
    href: "/courses/hifzul-quran",
  },
  {
    title: "Spoken English",
    description:
      "গ্রামারের ঝামেলা ছাড়াই শুদ্ধ উচ্চারণে Spoken English with Handwriting কোর্স।",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    href: "/courses/spoken-english",
  },
  {
    title: "Islamic Nasheed",
    description:
      "বাচ্চাদের জন্য ইসলামি নাশিদ শিক্ষা ও সুন্দর কণ্ঠ গঠনের কোর্স।",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    href: "/courses/islamic-nasheed",
  },
  {
    title: "Presentation Course",
    description:
      "আবৃত্তি, প্রমিত বাংলা উচ্চারণ ও প্রেজেন্টেশন স্কিল ডেভেলপমেন্ট কোর্স।",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",
    href: "/courses/presentation-course",
  },
];

export default function CoursesSection() {
  return (
    <section
      id="courses"
      className="relative overflow-hidden px-4 py-20 md:py-28"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="rounded-full border border-sky-200 bg-white/80 px-4 py-1.5 text-sky-800 shadow-sm backdrop-blur-md hover:bg-white">
            <Sparkles className="mr-2 h-4 w-4" />
            Our Premium Courses
          </Badge>

          <h2 className="mt-6 text-4xl font-black leading-tight text-slate-950 md:text-5xl">
            ইসলামিক ও আধুনিক শিক্ষার
            <span className="mt-2 block bg-gradient-to-r from-sky-800 via-cyan-700 to-teal-600 bg-clip-text text-transparent">
              সুন্দর কোর্সসমূহ
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-700">
            দেশি ও প্রবাসী শিশুদের জন্য কুরআন, হিফজ, Spoken English, ইসলামি
            নাশিদ, আবৃত্তি ও আরও অনেক গুরুত্বপূর্ণ কোর্স।
          </p>
        </div>

        {/* Courses Grid */}
        <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
          {courses.map((course) => (
            <Card
              key={course.title}
              className="
                group
                overflow-hidden
                rounded-[24px]
                border border-white/60
                bg-white/70
                shadow-[0_20px_60px_rgba(14,80,120,0.10)]
                backdrop-blur-2xl
                transition-all
                duration-300
                hover:-translate-y-2
                hover:shadow-[0_30px_80px_rgba(14,80,120,0.18)]
                md:rounded-[30px]
              "
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-900/10 to-transparent" />
              </div>

              <CardContent className="p-4 md:p-7">
                {/* Title */}
                <h3 className="text-lg font-black leading-snug text-slate-900 transition-colors group-hover:text-sky-800 md:text-2xl">
                  {course.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-6 text-slate-600 md:text-base md:leading-8">
                  {course.description}
                </p>

                {/* Button */}
                <Button
                  asChild
                  className="
                    mt-5
                    w-full
                    rounded-full
                    bg-sky-800
                    text-white
                    hover:bg-sky-900
                  "
                >
                  <Link href={course.href}>
                    বিস্তারিত দেখুন
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <SectionDivider />
    </section>
  );
}
