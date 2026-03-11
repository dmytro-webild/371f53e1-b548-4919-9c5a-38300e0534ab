"use client";

import Link from "next/link";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardGallery from "@/components/sections/hero/HeroBillboardGallery";
import TestimonialCardOne from "@/components/sections/testimonial/TestimonialCardOne";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";

export default function ServicesPage() {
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
      title: "Services",      items: [
        { label: "Wheelchair Transport", href: "/services" },
        { label: "Dialysis Transportation", href: "/services" },
        { label: "Hospital Discharge", href: "/services" },
        { label: "Senior Transportation", href: "/services" },
      ],
    },
    {
      title: "Company",      items: [
        { label: "About Us", href: "/about" },
        { label: "How It Works", href: "/how-it-works" },
        { label: "Our Fleet", href: "/fleet" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",      items: [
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
            text: "Book a Ride",            href: "/book"
          }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Comprehensive Medical Transportation Services"
          description="Explore our full range of specialized medical transportation solutions designed to meet every aspect of your healthcare journey. Each service is tailored to provide maximum safety, comfort, and reliability."
          tag="Services"
          tagAnimation="slide-up"
          background={{ variant: "canvas-reveal" }}
          galleryItems={[
            {
              src: "http://img.b2bpic.net/free-photo/full-shot-disabled-man-doing-sport-park_23-2148779032.jpg?_wi=2",              alt: "Wheelchair accessible van with hydraulic lift",              title: "Wheelchair Transportation",              description: "Fully accessible wheelchair vans"
            },
            {
              src: "http://img.b2bpic.net/free-photo/african-american-pediatrician-doctor-writing-disease-symptoms-clipboard_482257-27257.jpg?_wi=2",              alt: "Dialysis center medical treatment facility",              title: "Dialysis Transportation",              description: "Reliable scheduling for critical appointments"
            },
            {
              src: "http://img.b2bpic.net/free-photo/doctor-patient-sit-waiting-room-one-them-is-wearing-scrubs-other-is-wearing-blue-scrubs_482257-64814.jpg?_wi=2",              alt: "Hospital discharge patient leaving medical center",              title: "Hospital Discharge",              description: "Safe transition from hospital to home"
            },
          ]}
          buttons={[
            { text: "Book a Ride", href: "tel:+1-800-NEMT-911" },
            { text: "Learn More", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
          animationType="slide-up"
          useInvertedBackground={false}
          ariaLabel="Services gallery section"
        />
      </div>

      <div id="services-testimonials" data-section="services-testimonials">
        <TestimonialCardOne
          testimonials={[
            {
              id: "1",              name: "Margaret Johnson",              role: "Patient",              company: "Regular Dialysis Service",              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/woman-good-mood-looks-into-camera-with-smile-pink-background_197531-18060.jpg?_wi=2",              imageAlt: "Happy elderly woman portrait smiling"
            },
            {
              id: "2",              name: "David Chen",              role: "Hospital Administrator",              company: "City Medical Center",              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/mature-healthcare-worker-talking-her-patient-medical-appointment-clinic_637285-8987.jpg?_wi=2",              imageAlt: "Professional man hospital administrator"
            },
            {
              id: "3",              name: "Patricia Williams",              role: "Caregiver",              company: "Senior Care Family",              rating: 5,
              imageSrc:
                "http://img.b2bpic.net/free-photo/portrait-dentistry-assistant-looking-camera-standing-stomatology-clinic-caucasian-woman-with-nurse-occupation-working-dental-office-wearing-medical-uniform-teethcare_482257-28172.jpg?_wi=2",              imageAlt: "Compassionate female caregiver portrait"
            },
          ]}
          title="Service Testimonials"
          description="Hear from patients who have experienced our specialized medical transportation services firsthand."
          tag="Patient Experiences"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
        />
      </div>

      <div id="services-contact" data-section="services-contact">
        <ContactSplitForm
          title="Schedule Your Medical Transportation"
          description="Ready to book reliable medical transportation? Contact our team today to schedule your ride or get more information about our specialized services. We're available 24/7 to assist you."
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          mediaPosition="right"
          imageSrc="http://img.b2bpic.net/free-photo/revealing-shot-female-nurse-helping-elderly-woman-recover-her-muscles-after-accident-she-is-lying-hospital-bed-retirement-home_482257-20638.jpg?_wi=2"
          inputs={[
            {
              name: "fullName",              type: "text",              placeholder: "Full Name"
            },
            {
              name: "serviceType",              type: "text",              placeholder: "Type of Service Needed"
            },
            {
              name: "appointmentDate",              type: "text",              placeholder: "Preferred Date"
            },
            {
              name: "phone",              type: "tel",              placeholder: "Phone Number"
            },
          ]}
          textarea={{
            name: "specialRequests",            placeholder:
              "Any special mobility needs or medical considerations we should know about?",            rows: 5,
          }}
          buttonText="Book Transportation"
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
