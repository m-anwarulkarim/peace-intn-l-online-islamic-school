import ContactSection from "@/components/home/ContactSection";
import CoursesSection from "@/components/home/CoursesSection";
import TeachersSection from "@/components/home/teachersSection";
import FAQSection from "@/components/home/FAQSection";
import HeroSection from "@/components/home/herosection";
import React from "react";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <CoursesSection />
      <TeachersSection />
      <FAQSection />
      <ContactSection />
    </div>
  );
}
