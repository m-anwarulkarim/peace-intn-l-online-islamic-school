"use client";

import { Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SectionDivider from "../SectionDivider";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-4 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="rounded-full border border-sky-200 bg-white/80 px-4 py-1.5 text-sky-800 shadow-sm backdrop-blur-md">
            <Sparkles className="mr-2 h-4 w-4" />
            Contact & Admission
          </Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-950 md:text-5xl">
            ভর্তি ও যোগাযোগ
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-700">
            আপনার সন্তানের জন্য কোর্স জানতে নিচের ফর্মটি পূরণ করুন।
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact Info */}
          <div className="space-y-5">
            {[
              {
                icon: Phone,
                title: "Phone / WhatsApp",
                text: "+880 1XXX-XXXXXX",
              },
              {
                icon: Mail,
                title: "Email",
                text: "peaceislamicschool@gmail.com",
              },
              {
                icon: MapPin,
                title: "Location",
                text: "Bangladesh & Worldwide Online Classes",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <Card
                  key={item.title}
                  className="rounded-[28px] border-white/60 bg-white/75 shadow-lg backdrop-blur-2xl"
                >
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="rounded-2xl bg-sky-100 p-3 text-sky-800">
                      <Icon className="h-6 w-6" />
                    </div>

                    <div>
                      <h3 className="text-lg font-black text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-slate-600">{item.text}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Form */}
          <Card className="rounded-[32px] border-white/60 bg-white/80 shadow-[0_25px_70px_rgba(14,80,120,0.14)] backdrop-blur-2xl">
            <CardContent className="p-6 md:p-8">
              <form className="grid gap-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-800">
                      Student Name
                    </label>
                    <Input
                      placeholder="শিক্ষার্থীর নাম"
                      className="h-12 rounded-2xl border-sky-100 bg-white/80"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-800">
                      Guardian Phone
                    </label>
                    <Input
                      placeholder="+880..."
                      className="h-12 rounded-2xl border-sky-100 bg-white/80"
                    />
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-800">
                      Country
                    </label>
                    <Input
                      placeholder="Bangladesh / Saudi Arabia"
                      className="h-12 rounded-2xl border-sky-100 bg-white/80"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-800">
                      Course
                    </label>
                    <Input
                      placeholder="Hifzul Quran / Spoken English"
                      className="h-12 rounded-2xl border-sky-100 bg-white/80"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-800">
                    Message
                  </label>
                  <Textarea
                    placeholder="আপনার মেসেজ লিখুন..."
                    className="min-h-32 rounded-2xl border-sky-100 bg-white/80"
                  />
                </div>

                <Button className="h-12 rounded-full bg-sky-800 text-base font-bold text-white hover:bg-sky-900">
                  Submit Request
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      {/* <SectionDivider /> */}
    </section>
  );
}
