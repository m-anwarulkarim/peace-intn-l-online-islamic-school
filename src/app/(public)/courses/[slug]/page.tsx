import Image from "next/image";
import { notFound } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Layers3,
  MonitorPlay,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { courses } from "./coursesData";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  const course = courses.find((item) => item.slug === slug);

  if (!course) {
    return {
      title: "Course Not Found",
    };
  }

  return {
    title: course.title,
    description: course.shortDescription,
  };
}

export async function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug,
  }));
}

export default async function CourseDetailsPage({ params }: Props) {
  const { slug } = await params;

  const course = courses.find((item) => item.slug === slug);

  if (!course) {
    notFound();
  }

  return (
    <section className="relative overflow-hidden px-4 py-16 md:py-24">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Hero */}
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Left */}
          <div>
            <Badge className="rounded-full border border-sky-200 bg-white/80 px-4 py-1.5 text-sky-800 shadow-sm backdrop-blur-md hover:bg-white">
              <GraduationCap className="mr-2 h-4 w-4" />
              Premium Islamic Course
            </Badge>

            <h1 className="mt-6 text-4xl font-black leading-tight text-slate-950 md:text-6xl">
              {course.title}
            </h1>

            <p className="mt-5 text-xl font-semibold text-sky-800">
              {course.subtitle}
            </p>

            <p className="mt-6 text-lg leading-9 text-slate-700">
              {course.description}
            </p>

            {/* Info Cards */}
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <Card className="rounded-3xl border-white/60 bg-white/70 shadow-lg backdrop-blur-xl">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <CalendarDays className="h-5 w-5 text-sky-800" />

                    <div>
                      <p className="text-sm font-semibold text-slate-500">
                        Duration
                      </p>

                      <h3 className="mt-1 font-bold text-slate-900">
                        {course.duration}
                      </h3>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-white/60 bg-white/70 shadow-lg backdrop-blur-xl">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <MonitorPlay className="h-5 w-5 text-sky-800" />

                    <div>
                      <p className="text-sm font-semibold text-slate-500">
                        Class Type
                      </p>

                      <h3 className="mt-1 font-bold text-slate-900">
                        {course.classType}
                      </h3>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-white/60 bg-white/70 shadow-lg backdrop-blur-xl">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <Layers3 className="h-5 w-5 text-sky-800" />

                    <div>
                      <p className="text-sm font-semibold text-slate-500">
                        Level
                      </p>

                      <h3 className="mt-1 font-bold text-slate-900">
                        {course.level}
                      </h3>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right */}
          <div>
            <Card className="overflow-hidden rounded-[36px] border-white/60 bg-white/60 shadow-[0_30px_80px_rgba(14,80,120,0.18)] backdrop-blur-2xl">
              <CardContent className="p-3">
                <div className="relative aspect-[16/12] overflow-hidden rounded-[28px]">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    priority
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          {/* What You Will Learn */}
          <Card className="rounded-[32px] border-white/60 bg-white/70 shadow-[0_20px_60px_rgba(14,80,120,0.10)] backdrop-blur-2xl">
            <CardContent className="p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-sky-100 p-3 text-sky-800">
                  <BookOpen className="h-6 w-6" />
                </div>

                <div>
                  <h2 className="text-2xl font-black text-slate-950">
                    What You Will Learn
                  </h2>

                  <p className="mt-1 text-slate-600">
                    এই কোর্সে যা যা শেখানো হবে
                  </p>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="space-y-4">
                {course.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 text-sky-700" />

                    <p className="text-base leading-8 text-slate-700">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Who Can Join */}
          <Card className="rounded-[32px] border-white/60 bg-white/70 shadow-[0_20px_60px_rgba(14,80,120,0.10)] backdrop-blur-2xl">
            <CardContent className="p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-cyan-100 p-3 text-cyan-800">
                  <Users className="h-6 w-6" />
                </div>

                <div>
                  <h2 className="text-2xl font-black text-slate-950">
                    Who Can Join
                  </h2>

                  <p className="mt-1 text-slate-600">
                    যাদের জন্য এই কোর্স উপযুক্ত
                  </p>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="space-y-4">
                {course.whoCanJoin.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 text-cyan-700" />

                    <p className="text-base leading-8 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
