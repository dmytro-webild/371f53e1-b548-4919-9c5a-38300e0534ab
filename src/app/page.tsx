"use client";

import Link from "next/link";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroBillboardRotatedCarousel from "@/components/sections/hero/HeroBillboardRotatedCarousel";
import TestimonialAboutCard from "@/components/sections/about/TestimonialAboutCard";
import FeatureCardNineteen from "@/components/sections/feature/FeatureCardNineteen";
import FeatureCardNine from "@/components/sections/feature/FeatureCardNine";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import MetricCardSeven from "@/components/sections/metrics/MetricCardSeven";
import TestimonialCardOne from "@/components/sections/testimonial/TestimonialCardOne";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Heart, Shield, Phone, MapPin, Clock, Users } from "lucide-react";

export default function HomePage() {
  const navItems = [
    { name: "Home", id: "/" },
    { name: "Services", id: "#services" },
    { name: "How It Works", id: "#how-it-works" },
    { name: "Fleet", id: "#fleet" },
    { name: "About", id: "#about" },
    { name: "Contact", id: "#contact" },
  ];

  const footerColumns = [
    {
      title: "Services",      items: [
        { label: "Wheelchair Transport", href: "#services" },
        { label: "Dialysis Transportation", href: "#services" },
        { label: "Hospital Discharge", href: "#services" },
        { label: "Senior Transportation", href: "#services" },
      ],
    },
    {
      title: "Company",      items: [
        { label: "About Us", href: "#about" },
        { label: "How It Works", href: "#how-it-works" },
        { label: "Our Fleet", href: "#fleet" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Support",      items: [
        { label: "Book a Ride", href: "tel:+1-800-NEMT-911" },
        { label: "Pricing", href: "#services" },
        { label: "Insurance", href: "#faq" },
        { label: "Emergency", href: "tel:+1-800-NEMT-911" },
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

  const handleContactSubmit = (data: Record<string, string>) => {
    console.log("Form submitted:", data);
    // Validate required fields
    if (!data.fullName || !data.phone || !data.email) {
      alert("Please fill in all required fields.");
      return;
    }
    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      alert("Please enter a valid email address.");
      return;
    }
    // Phone regex validation (basic)
    const phoneRegex = /^[\d\-\+\s\(\)]{10}$/;
    if (!phoneRegex.test(data.phone)) {
      alert("Please enter a valid phone number.");
      return;
    }
    // Success feedback
    alert("Thank you for contacting us! We'll respond within 24 hours.");
    // Reset form by reloading or clearing inputs
    window.location.reload();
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
          navItems={navItems}
          button={{
            text: "Book a Ride",            href: "tel:+1-800-NEMT-911"}}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="Safe, Reliable Medical Transportation You Can Trust"
          description="Wheelchair accessible transportation for hospital visits, dialysis appointments, and senior care. Trust our trained professionals to get you there safely and on time."
          tag="Premium Healthcare Solutions"
          tagIcon={Heart}
          tagAnimation="slide-up"
          background={{ variant: "canvas-reveal" }}
          buttons={[
            { text: "Book a Ride", href: "tel:+1-800-NEMT-911" },
            { text: "Learn More", href: "#services" },
          ]}
          buttonAnimation="slide-up"
          carouselItems={[
            {
              id: "1",              imageSrc: "http://img.b2bpic.net/free-photo/thoughtful-woman-wheelchair_1098-13324.jpg",              imageAlt: "Modern wheelchair accessible medical transport van"},
            {
              id: "2",              imageSrc: "http://img.b2bpic.net/free-photo/cute-middle-age-couple-having-date-adventure-park_23-2149016086.jpg?_wi=1",              imageAlt: "Professional NEMT transportation team with patients"},
            {
              id: "3",              imageSrc: "http://img.b2bpic.net/free-photo/full-shot-disabled-man-doing-sport-park_23-2148779032.jpg?_wi=1",              imageAlt: "Wheelchair accessible van with hydraulic lift"},
            {
              id: "4",              imageSrc: "http://img.b2bpic.net/free-photo/african-american-pediatrician-doctor-writing-disease-symptoms-clipboard_482257-27257.jpg?_wi=1",              imageAlt: "Dialysis center medical treatment facility"},
            {
              id: "5",              imageSrc: "http://img.b2bpic.net/free-photo/doctor-patient-sit-waiting-room-one-them-is-wearing-scrubs-other-is-wearing-blue-scrubs_482257-64814.jpg?_wi=1",              imageAlt: "Hospital discharge patient leaving medical center"},
            {
              id: "6",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-elderly-smiling-driver-black-jacket-holding-ticket-crop-female-passenger_7502-10656.jpg?_wi=1",              imageAlt: "Compassionate caregiver assisting elderly person"},
          ]}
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
          imageSrc="http://img.b2bpic.net/free-photo/cute-middle-age-couple-having-date-adventure-park_23-2149016086.jpg?_wi=1"
          imageAlt="Professional NEMT transportation team with patients"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardNine
          features={[
            {
              id: 1,
              title: "Wheelchair Transportation",              description: "Fully accessible wheelchair vans with hydraulic lifts and secure tie-down systems. Our drivers are trained in proper wheelchair handling to ensure your safety and comfort throughout your journey.",              buttons: [{ text: "Learn More", href: "#services" }],
              phoneOne: {
                imageSrc: "http://img.b2bpic.net/free-photo/full-shot-disabled-man-doing-sport-park_23-2148779032.jpg?_wi=1",                imageAlt: "Wheelchair accessible van with hydraulic lift"},
              phoneTwo: {
                imageSrc: "http://img.b2bpic.net/free-photo/full-shot-disabled-man-doing-sport-park_23-2148779032.jpg?_wi=1",                imageAlt: "Wheelchair accessible van with hydraulic lift"},
            },
            {
              id: 2,
              title: "Dialysis Transportation",              description: "We understand the critical nature of dialysis appointments. Our reliable scheduling ensures you never miss a treatment. We coordinate with dialysis centers for seamless pickup and dropoff timing.",              buttons: [{ text: "Learn More", href: "#services" }],
              phoneOne: {
                imageSrc: "http://img.b2bpic.net/free-photo/african-american-pediatrician-doctor-writing-disease-symptoms-clipboard_482257-27257.jpg?_wi=1",                imageAlt: "Dialysis center medical treatment facility"},
              phoneTwo: {
                imageSrc: "http://img.b2bpic.net/free-photo/african-american-pediatrician-doctor-writing-disease-symptoms-clipboard_482257-27257.jpg?_wi=1",                imageAlt: "Dialysis center medical treatment facility"},
            },
            {
              id: 3,
              title: "Hospital Discharge Transportation",              description: "Transition safely from hospital to home with our specialized discharge transportation service. Our drivers are trained to assist patients during recovery and ensure comfortable, secure transport.",              buttons: [{ text: "Learn More", href: "#services" }],
              phoneOne: {
                imageSrc: "http://img.b2bpic.net/free-photo/doctor-patient-sit-waiting-room-one-them-is-wearing-scrubs-other-is-wearing-blue-scrubs_482257-64814.jpg?_wi=1",                imageAlt: "Hospital discharge patient leaving medical center"},
              phoneTwo: {
                imageSrc: "http://img.b2bpic.net/free-photo/doctor-patient-sit-waiting-room-one-them-is-wearing-scrubs-other-is-wearing-blue-scrubs_482257-64814.jpg?_wi=1",                imageAlt: "Hospital discharge patient leaving medical center"},
            },
            {
              id: 4,
              title: "Senior Transportation",              description: "Dedicated transportation for seniors with patient, experienced drivers. We offer door-to-door service with assistance for mobility challenges and respectful, personalized care.",              buttons: [{ text: "Learn More", href: "#services" }],
              phoneOne: {
                imageSrc: "http://img.b2bpic.net/free-photo/front-view-elderly-smiling-driver-black-jacket-holding-ticket-crop-female-passenger_7502-10656.jpg?_wi=2",                imageAlt: "Compassionate caregiver assisting elderly person"},
              phoneTwo: {
                imageSrc: "http://img.b2bpic.net/free-photo/front-view-elderly-smiling-driver-black-jacket-holding-ticket-crop-female-passenger_7502-10656.jpg?_wi=2",                imageAlt: "Compassionate caregiver assisting elderly person"},
            },
            {
              id: 5,
              title: "Long Distance Medical Trips",              description: "Travel confidently for distant medical appointments, treatments, or procedures. Our professional drivers provide comfortable, safe long-distance transportation with rest stops when needed.",              buttons: [{ text: "Learn More", href: "#services" }],
              phoneOne: {
                imageSrc: "http://img.b2bpic.net/free-photo/young-adults-travelling-winter-time_23-2149211192.jpg?_wi=1",                imageAlt: "Long distance medical transport professional"},
              phoneTwo: {
                imageSrc: "http://img.b2bpic.net/free-photo/young-adults-travelling-winter-time_23-2149211192.jpg?_wi=2",                imageAlt: "Long distance medical transport professional"},
            },
          ]}
          showStepNumbers={true}
          title="Comprehensive Medical Transportation Services"
          description="We provide specialized transportation solutions tailored to your healthcare needs with compassionate, trained staff."
          tag="Services"
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="how-it-works" data-section="how-it-works">
        <FeatureCardNineteen
          features={[
            {
              id: 1,
              tag: "Step 1",              title: "Request Your Ride",              subtitle: "Quick and easy booking",              description: "Contact us via phone, website, or mobile app to request a ride. Provide your pickup and dropoff locations, appointment date and time, and any special mobility needs.",              imageSrc: "http://img.b2bpic.net/free-vector/medical-booking-app-interface_23-2148559009.jpg?_wi=1",              imageAlt: "Mobile phone booking app interface"},
            {
              id: 2,
              tag: "Step 2",              title: "Confirm Your Appointment",              subtitle: "Real-time confirmation",              description: "We confirm your reservation immediately and provide you with driver details, vehicle information, and estimated pickup time. You'll receive a courtesy call 30 minutes before arrival.",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-leaning-table-with-smartphone_1262-1149.jpg?_wi=1",              imageAlt: "Confirmation message notification checkmark"},
            {
              id: 3,
              tag: "Step 3",              title: "Safe, Comfortable Transport",              subtitle: "Professional door-to-door service",              description: "Our trained driver arrives on time and provides professional, compassionate transportation. We ensure your comfort and safety throughout your entire journey to your destination.",              imageSrc: "http://img.b2bpic.net/free-photo/long-distance-relationship-couple-meeting-after-long-time_23-2149315860.jpg?_wi=1",              imageAlt: "Professional driver medical transport vehicle"},
          ]}
          title="Simple Three-Step Process"
          description="Booking your medical transportation is easy and stress-free. Follow our streamlined process to schedule your ride."
          tag="How It Works"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="fleet" data-section="fleet">
        <ProductCardFour
          products={[
            {
              id: "1",              name: "Wheelchair Accessible Van",              price: "Specialized Transport",              variant: "Hydraulic Lift • Secure Tie-Downs • 2 Positions",              imageSrc: "http://img.b2bpic.net/free-photo/he-s-starting-business-travel_329181-15193.jpg?_wi=1",              imageAlt: "Wheelchair accessible van modern white"},
            {
              id: "2",              name: "Medical Transport Vehicle",              price: "Standard Service",              variant: "Comfortable Seating • Climate Control • Smooth Ride",              imageSrc: "http://img.b2bpic.net/free-photo/closeup-bright-car-door-concept-modern-car_181624-30983.jpg?_wi=1",              imageAlt: "Medical transport vehicle professional clean"},
            {
              id: "3",              name: "Stretcher Transport Van",              price: "Advanced Care",              variant: "Hospital-Grade Equipment • Professional Monitoring • Secure Fasteners",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-public-transportation_23-2148627009.jpg?_wi=1",              imageAlt: "Stretcher transport medical equipment van"},
          ]}
          title="Our Professional Fleet"
          description="Modern, well-maintained vehicles equipped with state-of-the-art accessibility features and safety technology."
          tag="Fleet"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardSeven
          metrics={[
            {
              id: "1",              value: "50,000+",              title: "Rides Completed Safely",              items: [
                "Zero safety incidents",                "100% professional drivers",                "State-of-the-art vehicles"],
            },
            {
              id: "2",              value: "12+ Years",              title: "Industry Experience",              items: [
                "Trusted healthcare partner",                "Award-winning service",                "Continuous improvement"],
            },
            {
              id: "3",              value: "98%",              title: "Customer Satisfaction Rating",              items: ["5-star reviews", "Compassionate care", "On-time service"],
            },
            {
              id: "4",              value: "24/7",              title: "Service Availability",              items: [
                "All-day scheduling",                "Emergency service",                "Regional coverage"],
            },
          ]}
          title="Our Proven Track Record"
          description="Trusted by thousands of patients and healthcare providers across the region."
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          testimonials={[
            {
              id: "1",              name: "Margaret Johnson",              role: "Patient",              company: "Regular Dialysis Service",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/woman-good-mood-looks-into-camera-with-smile-pink-background_197531-18060.jpg?_wi=1",              imageAlt: "Happy elderly woman portrait smiling"},
            {
              id: "2",              name: "David Chen",              role: "Hospital Administrator",              company: "City Medical Center",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/mature-healthcare-worker-talking-her-patient-medical-appointment-clinic_637285-8987.jpg?_wi=1",              imageAlt: "Professional man hospital administrator"},
            {
              id: "3",              name: "Patricia Williams",              role: "Caregiver",              company: "Senior Care Family",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-dentistry-assistant-looking-camera-standing-stomatology-clinic-caucasian-woman-with-nurse-occupation-working-dental-office-wearing-medical-uniform-teethcare_482257-28172.jpg?_wi=1",              imageAlt: "Compassionate female caregiver portrait"},
            {
              id: "4",              name: "Robert Martinez",              role: "Patient",              company: "Post-Surgery Recovery",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/doctor-offering-medical-teleconsultation_23-2149328996.jpg",              imageAlt: "Happy male patient recovery portrait"},
            {
              id: "5",              name: "Susan Taylor",              role: "Healthcare Coordinator",              company: "Community Health Services",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/studio-shot-successful-blonde-middle-aged-female-therapist-posing-isolated-with-broad-happy-smile-wearing-white-medical-gown-stethoscope-around-her-neck_343059-2253.jpg",              imageAlt: "Professional woman healthcare coordinator"},
            {
              id: "6",              name: "James Anderson",              role: "Patient Family",              company: "Long Distance Transport",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/happy-smiley-family-posing-while-giving-thumbs-up_23-2148414907.jpg",              imageAlt: "Grateful family member satisfied portrait"},
          ]}
          title="What Our Patients Say"
          description="Real testimonials from patients and families who trust NEMT Transportation."
          tag="Testimonials"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          faqs={[
            {
              id: "1",              title: "How do I book a ride?",              content: "You can book a ride by calling our service line at 1-800-NEMT-911, visiting our website, or using our mobile app. Simply provide your pickup location, dropoff location, and preferred appointment time. We'll confirm your reservation immediately."},
            {
              id: "2",              title: "Are your drivers trained in medical care?",              content: "Yes, all our drivers are professionally trained and background-checked. They receive specialized training in patient assistance, wheelchair handling, and compassionate care. Many have healthcare backgrounds or certifications."},
            {
              id: "3",              title: "Do you accept insurance?",              content: "We work with most insurance plans and Medicaid/Medicare. We handle insurance billing directly, so you don't have to worry about paperwork. Contact us for details about your specific insurance coverage and co-pay information."},
            {
              id: "4",              title: "What areas do you serve?",              content: "We provide transportation services throughout the region and surrounding counties. We also offer long-distance medical transport for appointments outside our primary service area. Call us at 1-800-NEMT-911 to confirm coverage for your location."},
            {
              id: "5",              title: "What if I need to cancel or reschedule?",              content: "You can cancel or reschedule your appointment up to 24 hours in advance with no penalty. For emergency cancellations, please call us as soon as possible at 1-800-NEMT-911 to adjust your reservation."},
            {
              id: "6",              title: "Are your vehicles wheelchair accessible?",              content: "Yes, all our vehicles are equipped with wheelchair lifts or ramps and secure tie-down systems. We also offer stretcher transport for patients with limited mobility. Our trained drivers ensure safe, secure transport for all passengers."},
          ]}
          sideTitle="Frequently Asked Questions"
          sideDescription="Find answers to common questions about our services, pricing, and booking process. Call us anytime at 1-800-NEMT-911."
          textPosition="left"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Get in Touch With Us"
          description="Have questions about our transportation services? We're here to help. Fill out the form below or contact us directly. Our team responds within 24 hours."
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          mediaPosition="right"
          imageSrc="http://img.b2bpic.net/free-photo/revealing-shot-female-nurse-helping-elderly-woman-recover-her-muscles-after-accident-she-is-lying-hospital-bed-retirement-home_482257-20638.jpg?_wi=1"
          inputs={[
            {
              name: "fullName",              type: "text",              placeholder: "Full Name",              required: true,
            },
            {
              name: "phone",              type: "tel",              placeholder: "Phone Number",              required: true,
            },
            {
              name: "email",              type: "email",              placeholder: "Email Address",              required: true,
            },
            {
              name: "serviceType",              type: "text",              placeholder: "Type of Service Needed"},
          ]}
          textarea={{
            name: "message",            placeholder: "Please share details about your transportation needs or questions",            rows: 5,
          }}
          buttonText="Send Message"
          onSubmit={handleContactSubmit}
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
