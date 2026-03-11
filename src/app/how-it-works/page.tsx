"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import FeatureCardNineteen from "@/components/sections/feature/FeatureCardNineteen";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import Link from "next/link";
import { Heart } from "lucide-react";

export default function HowItWorksPage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "/services" },
    { name: "How It Works", id: "/how-it-works" },
    { name: "Fleet", id: "/fleet" },
    { name: "About", id: "/about" },
    { name: "Contact", id: "/contact" },
  ];

  const footerColumns = [
    {
      title: "Services",
      items: [
        { label: "Wheelchair Transport", href: "/services" },
        { label: "Dialysis Transportation", href: "/services" },
        { label: "Hospital Discharge", href: "/services" },
        { label: "Senior Transportation", href: "/services" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "How It Works", href: "/how-it-works" },
        { label: "Our Fleet", href: "/fleet" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      items: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Accessibility", href: "#" },
        { label: "Insurance Information", href: "#" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="small"
      sizing="mediumLargeSizeLargeTitles"
      background="grid"
      cardStyle="soft-shadow"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="NEMT Transportation"
          navItems={navItems}
          button={{
            text: "Book a Ride",
            href: "/book",
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="how-it-works" data-section="how-it-works" className="mx-auto px-4 md:px-6">
        <FeatureCardNineteen
          features={[
            {
              id: 1,
              tag: "Step 1",
              title: "Request Your Ride",
              subtitle: "Quick and easy booking",
              description:
                "Contact us via phone, website, or mobile app to request a ride. Provide your pickup and dropoff locations, appointment date and time, and any special mobility needs.",
              imageSrc:
                "http://img.b2bpic.net/free-vector/medical-booking-app-interface_23-2148559009.jpg?_wi=2",
              imageAlt: "mobile phone booking app interface",
            },
            {
              id: 2,
              tag: "Step 2",
              title: "Confirm Your Appointment",
              subtitle: "Real-time confirmation",
              description:
                "We confirm your reservation immediately and provide you with driver details, vehicle information, and estimated pickup time. You'll receive a courtesy call 30 minutes before arrival.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/smiling-woman-leaning-table-with-smartphone_1262-1149.jpg?_wi=2",
              imageAlt: "confirmation message notification checkmark",
            },
            {
              id: 3,
              tag: "Step 3",
              title: "Safe, Comfortable Transport",
              subtitle: "Professional door-to-door service",
              description:
                "Our trained driver arrives on time and provides professional, compassionate transportation. We ensure your comfort and safety throughout your entire journey to your destination.",
              imageSrc:
                "http://img.b2bpic.net/free-photo/long-distance-relationship-couple-meeting-after-long-time_23-2149315860.jpg?_wi=2",
              imageAlt: "professional driver medical transport vehicle",
            },
          ]}
          title="Simple Three-Step Process"
          description="Booking your medical transportation is easy and stress-free. Follow our streamlined process to schedule your ride."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="How It Works"
          tagAnimation="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={footerColumns}
          copyrightText="© 2025 NEMT Transportation. All rights reserved. Providing safe, reliable medical transportation services."
        />
      </div>
    </ThemeProvider>
  );
}