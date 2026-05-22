"use client";

import Image from "next/image";
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  Star,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import SectionDivider from "../SectionDivider";

const teachers = [
  {
    name: "মাওলানা আমিমুল ইহছান",
    title: "কামিল, হাদিস | English Honours",
    image:
      "data:image/jpeg;base64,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",
    experience: "১০ বছরের অভিজ্ঞতা",
    points: [
      "কামিল, হাদিস — ইসলামি আরবি বিশ্ববিদ্যালয়",
      "অনার্স, ইংরেজি ডিপার্টমেন্ট — সরকারি তিতুমীর কলেজ",
      "ক্বেরাত কোর্স — মুমিন বাড়ি মাদ্রাসা, চাঁদপুর",
      "আদব কোর্স — মারকাজুল হুদা",
      "প্রি-IELTS কোর্স — আহমাদ’স এডুকেশন",
    ],
  },
  {
    name: "হাফেজ মাওলানা শরিফুল ইসলাম",
    title: "কামিল, দাওরা | নুরানি প্রশিক্ষণপ্রাপ্ত",
    image:
      "data:image/jpeg;base64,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",
    experience: "৫ বছরের অভিজ্ঞতা",
    points: [
      "কামিল ও দাওরা সম্পন্ন",
      "নুরানি প্রশিক্ষণপ্রাপ্ত শিক্ষক",
      "নুরানি বিভাগে অভিজ্ঞতা",
      "হেফজখানায় প্রায় ৫ বছরের অভিজ্ঞতা",
      "শিশুদের কুরআন শিক্ষায় যত্নশীল পাঠদান",
    ],
  },
  {
    name: "মাওলানা সাব্বির হোসেন",
    title: "দাওরা | নুরানি প্রশিক্ষণপ্রাপ্ত",
    image:
      "data:image/jpeg;base64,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",
    experience: "৩ বছরের অভিজ্ঞতা",
    points: [
      "দাওরা সম্পন্ন",
      "নুরানি প্রশিক্ষণপ্রাপ্ত শিক্ষক",
      "নুরানি ও নাজেরা বিভাগে অভিজ্ঞতা",
      "প্রায় ৩ বছরের শিক্ষকতার অভিজ্ঞতা",
      "শিশুবান্ধব সহজ পাঠদান পদ্ধতি",
    ],
  },
];

export default function TeachersSection() {
  return (
    <section
      id="teachers"
      className="relative overflow-hidden px-4 py-20 md:py-28"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="rounded-full border border-sky-200 bg-white/80 px-4 py-1.5 text-sky-800 shadow-sm backdrop-blur-md hover:bg-white">
            <Sparkles className="mr-2 h-4 w-4" />
            Experienced Teachers
          </Badge>

          <h2 className="mt-6 text-4xl font-black leading-tight text-slate-950 md:text-5xl">
            অভিজ্ঞ ও যোগ্য
            <span className="mt-2 block bg-gradient-to-r from-sky-800 via-cyan-700 to-teal-600 bg-clip-text text-transparent">
              উস্তাদগণ
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-700">
            কুরআন, হিফজ, নুরানি, নাজেরা, ইংরেজি ও ইসলামিক শিক্ষায় অভিজ্ঞ
            শিক্ষকদের তত্ত্বাবধানে শিশুদের জন্য যত্নশীল পাঠদান।
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {teachers.map((teacher) => (
            <Card
              key={teacher.name}
              className="group overflow-hidden rounded-[32px] border border-white/60 bg-white/75 shadow-[0_20px_60px_rgba(14,80,120,0.10)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(14,80,120,0.18)]"
            >
              <CardContent className="p-0">
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={teacher.image}
                    alt={teacher.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />

                  <div className="absolute left-5 top-5">
                    <Badge className="rounded-full bg-white/90 px-4 py-1.5 text-sky-800 shadow-md hover:bg-white">
                      <Award className="mr-2 h-4 w-4" />
                      {teacher.experience}
                    </Badge>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <h3 className="text-2xl font-black">{teacher.name}</h3>
                    <p className="mt-1 text-sm font-medium text-white/80">
                      {teacher.title}
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-sky-100 p-3 text-sky-800">
                      <GraduationCap className="h-5 w-5" />
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900">
                        Qualification
                      </h4>
                      <p className="text-sm text-slate-500">
                        শিক্ষা ও অভিজ্ঞতা
                      </p>
                    </div>
                  </div>

                  <Separator className="my-5 bg-sky-100" />

                  <div className="space-y-3">
                    {teacher.points.map((point) => (
                      <div key={point} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-700" />
                        <p className="text-sm leading-7 text-slate-600">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between rounded-2xl border border-sky-100 bg-sky-50/80 px-4 py-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-sky-800">
                      <BookOpenCheck className="h-4 w-4" />
                      Premium Class
                    </div>

                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <SectionDivider />
    </section>
  );
}
