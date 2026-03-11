"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import Link from "next/link";

export default function ContactPage() {
  const handleContactSubmit = (data: Record<string, string>) => {
    console.log("Contact form submitted:", data);
    // Handle form submission here
  };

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

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Get in Touch With Us"
          description="Have questions about our transportation services? We're here to help. Fill out the form below or contact us directly. Our team responds within 24 hours."
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          mediaPosition="right"
          imageSrc="http://img.b2bpic.net/free-photo/revealing-shot-female-nurse-helping-elderly-woman-recover-her-muscles-after-accident-she-is-lying-hospital-bed-retirement-home_482257-20638.jpg?_wi=3"
          inputs={[
            {
              name: "fullName",
              type: "text",
              placeholder: "Full Name",
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
            },
            {
              name: "serviceType",
              type: "text",
              placeholder: "Type of Service Needed",
            },
          ]}
          textarea={{
            name: "message",
            placeholder: "Please share details about your transportation needs or questions",
            rows: 5,
          }}
          buttonText="Send Message"
          onSubmit={handleContactSubmit}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          faqs={[
            {
              id: "1",
              title: "How do I book a ride?",
              content: "You can book a ride by calling our service line, visiting our website, or using our mobile app. Simply provide your pickup location, dropoff location, and preferred appointment time. We'll confirm your reservation immediately.",
            },
            {
              id: "2",
              title: "Are your drivers trained in medical care?",
              content: "Yes, all our drivers are professionally trained and background-checked. They receive specialized training in patient assistance, wheelchair handling, and compassionate care. Many have healthcare backgrounds or certifications.",
            },
            {
              id: "3",
              title: "Do you accept insurance?",
              content: "We work with most insurance plans and Medicaid/Medicare. We handle insurance billing directly, so you don't have to worry about paperwork. Contact us for details about your specific insurance coverage.",
            },
            {
              id: "4",
              title: "What areas do you serve?",
              content: "We provide transportation services throughout the region and surrounding counties. We also offer long-distance medical transport for appointments outside our primary service area. Call us to confirm coverage for your location.",
            },
            {
              id: "5",
              title: "What if I need to cancel or reschedule?",
              content: "You can cancel or reschedule your appointment up to 24 hours in advance with no penalty. For emergency cancellations, please call us as soon as possible to adjust your reservation.",
            },
            {
              id: "6",
              title: "Are your vehicles wheelchair accessible?",
              content: "Yes, all our vehicles are equipped with wheelchair lifts or ramps. We have specialized tie-down systems and trained drivers to ensure safe, secure transport for wheelchair users.",
            },
          ]}
          sideTitle="Frequently Asked Questions"
          sideDescription="Find answers to common questions about our services, pricing, and booking process."
          textPosition="left"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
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