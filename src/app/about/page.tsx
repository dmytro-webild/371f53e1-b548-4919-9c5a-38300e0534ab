"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import TestimonialAboutCard from "@/components/sections/about/TestimonialAboutCard";
import FeatureCardNineteen from "@/components/sections/feature/FeatureCardNineteen";
import MetricCardSeven from "@/components/sections/metrics/MetricCardSeven";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import Link from "next/link";
import { Heart, Shield } from "lucide-react";

export default function AboutPage() {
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
          navItems={[
            { name: "Home", id: "/" },
            { name: "Services", id: "/services" },
            { name: "How It Works", id: "/how-it-works" },
            { name: "Fleet", id: "/fleet" },
            { name: "About", id: "/about" },
            { name: "Contact", id: "/contact" },
          ]}
          button={{
            text: "Book a Ride",
            href: "/book",
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="about" data-section="about">
        <TestimonialAboutCard
          tag="Our Mission"
          tagIcon={Shield}
          title="Compassionate Care Meets Professional Excellence"
          description="Patient Safety & Reliability"
          subdescription="NEMT Transportation - Trusted Partner in Your Healthcare Journey"
          icon={Heart}
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/cute-middle-age-couple-having-date-adventure-park_23-2149016086.jpg?_wi=2"
          imageAlt="healthcare team professional medical staff"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardSeven
          metrics={[
            {
              id: "1",
              value: "50,000+",
              title: "Rides Completed Safely",
              items: [
                "Zero safety incidents",
                "100% professional drivers",
                "State-of-the-art vehicles",
              ],
            },
            {
              id: "2",
              value: "12+ Years",
              title: "Industry Experience",
              items: [
                "Trusted healthcare partner",
                "Award-winning service",
                "Continuous improvement",
              ],
            },
            {
              id: "3",
              value: "98%",
              title: "Customer Satisfaction Rating",
              items: [
                "5-star reviews",
                "Compassionate care",
                "On-time service",
              ],
            },
            {
              id: "4",
              value: "24/7",
              title: "Service Availability",
              items: [
                "All-day scheduling",
                "Emergency service",
                "Regional coverage",
              ],
            },
          ]}
          title="Our Proven Track Record"
          description="Trusted by thousands of patients and healthcare providers across the region."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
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
          ]}
          copyrightText="© 2025 NEMT Transportation. All rights reserved. Providing safe, reliable medical transportation services."
        />
      </div>
    </ThemeProvider>
  );
}