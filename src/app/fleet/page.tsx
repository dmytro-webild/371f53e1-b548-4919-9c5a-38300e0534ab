"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import Link from "next/link";

export default function FleetPage() {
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

      <div id="fleet" data-section="fleet" className="mx-auto px-4 md:px-6">
        <ProductCardFour
          products={[
            {
              id: "1",
              name: "Wheelchair Accessible Van",
              price: "Specialized Transport",
              variant: "Hydraulic Lift • Secure Tie-Downs • 2 Positions",
              imageSrc:
                "http://img.b2bpic.net/free-photo/he-s-starting-business-travel_329181-15193.jpg?_wi=2",
              imageAlt: "wheelchair accessible van modern white",
            },
            {
              id: "2",
              name: "Medical Transport Vehicle",
              price: "Standard Service",
              variant: "Comfortable Seating • Climate Control • Smooth Ride",
              imageSrc:
                "http://img.b2bpic.net/free-photo/closeup-bright-car-door-concept-modern-car_181624-30983.jpg?_wi=2",
              imageAlt: "medical transport vehicle professional clean",
            },
            {
              id: "3",
              name: "Stretcher Transport Van",
              price: "Advanced Care",
              variant: "Hospital-Grade Equipment • Professional Monitoring • Secure Fasteners",
              imageSrc:
                "http://img.b2bpic.net/free-photo/front-view-woman-public-transportation_23-2148627009.jpg?_wi=2",
              imageAlt: "stretcher transport medical equipment van",
            },
          ]}
          title="Our Professional Fleet"
          description="Modern, well-maintained vehicles equipped with state-of-the-art accessibility features and safety technology."
          tag="Fleet"
          tagAnimation="slide-up"
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          useInvertedBackground={false}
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