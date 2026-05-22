"use client";

import { useState } from "react";

import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import SectionDivider from "../SectionDivider";

const faqs = [
  {
    question: "ক্লাস কি অনলাইনে হবে?",
    answer:
      "জি, সকল ক্লাস অনলাইনে পরিচালিত হয়। দেশি ও প্রবাসী শিক্ষার্থীরা ঘরে বসেই ক্লাস করতে পারবে।",
  },
  {
    question: "কোন বয়সের শিশুরা ভর্তি হতে পারবে?",
    answer:
      "সাধারণত ৪ বছর থেকে শুরু করে কিশোর বয়স পর্যন্ত শিক্ষার্থীরা বিভিন্ন কোর্সে ভর্তি হতে পারবে।",
  },
  {
    question: "ক্লাস কোন মাধ্যমে নেওয়া হয়?",
    answer:
      "Zoom, Google Meet বা অন্যান্য নিরাপদ অনলাইন প্ল্যাটফর্মের মাধ্যমে লাইভ ক্লাস নেওয়া হয়।",
  },
  {
    question: "মেয়েদের জন্য আলাদা ব্যবস্থা আছে কি?",
    answer:
      "জি, প্রয়োজনে মেয়েদের জন্য আলাদা ক্লাস ও উপযুক্ত পরিবেশ নিশ্চিত করা হয়।",
  },
  {
    question: "কুরআন শিক্ষায় কি তাজবীদ শেখানো হয়?",
    answer:
      "জি, নুরানি, নাজেরা ও হিফজ কোর্সে শুদ্ধ তাজবীদ ও মাখরাজের উপর বিশেষ গুরুত্ব দেওয়া হয়।",
  },
  {
    question: "ক্লাসের রেকর্ড পাওয়া যাবে কি?",
    answer:
      "নির্দিষ্ট কিছু কোর্সে ক্লাস রেকর্ড সুবিধা দেওয়া হতে পারে, যাতে শিক্ষার্থীরা পরে পুনরায় অনুশীলন করতে পারে।",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden px-4 py-20 md:py-28">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="rounded-full border border-sky-200 bg-white/80 px-4 py-1.5 text-sky-800 shadow-sm backdrop-blur-md hover:bg-white">
            <Sparkles className="mr-2 h-4 w-4" />
            Frequently Asked Questions
          </Badge>

          <h2 className="mt-6 text-4xl font-black leading-tight text-slate-950 md:text-5xl">
            সাধারণ
            <span className="mt-2 block bg-gradient-to-r from-sky-800 via-cyan-700 to-teal-600 bg-clip-text text-transparent">
              জিজ্ঞাসা
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-700">
            শিক্ষার্থী ও অভিভাবকদের সাধারণ কিছু প্রশ্ন ও উত্তর।
          </p>
        </div>

        {/* FAQ List */}
        <div className="mt-16 space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <Card
                key={faq.question}
                className="
                  overflow-hidden
                  rounded-[28px]
                  border border-white/60
                  bg-white/75
                  shadow-[0_20px_60px_rgba(14,80,120,0.08)]
                  backdrop-blur-2xl
                "
              >
                <CardContent className="p-0">
                  {/* Question */}
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="
                      flex w-full items-center justify-between
                      gap-4
                      px-6 py-5
                      text-left
                      transition-colors
                      hover:bg-sky-50/70
                    "
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="
                          flex h-12 w-12 shrink-0 items-center justify-center
                          rounded-2xl
                          bg-gradient-to-br
                          from-sky-100
                          to-cyan-100
                          text-sky-800
                        "
                      >
                        <HelpCircle className="h-6 w-6" />
                      </div>

                      <div>
                        <h3 className="text-lg font-black leading-8 text-slate-900 md:text-xl">
                          {faq.question}
                        </h3>
                      </div>
                    </div>

                    <ChevronDown
                      className={`
                        h-5 w-5 shrink-0 text-sky-800 transition-transform duration-300
                        ${isOpen ? "rotate-180" : ""}
                      `}
                    />
                  </button>

                  {/* Answer */}
                  <div
                    className={`
                      grid transition-all duration-300
                      ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }
                    `}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-sky-100 px-6 pb-6 pt-5">
                        <p className="pl-16 text-base leading-8 text-slate-600">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      <SectionDivider />
    </section>
  );
}
