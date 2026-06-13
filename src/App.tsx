import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import ServiceEstimator from './components/ServiceEstimator';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import ServiceArea from './components/ServiceArea';
import FAQs from './components/FAQs';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preSelectedServiceId, setPreSelectedServiceId] = useState<string | undefined>(undefined);

  const handleOpenBooking = (serviceId?: string) => {
    setPreSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setPreSelectedServiceId(undefined);
  };

  return (
    <div className="min-h-screen bg-bento-bg text-neutral-200 select-none antialiased scroll-smooth selection:bg-bento-red selection:text-white" id="top">
      
      {/* Sticky Main Header Navigation bar */}
      <Header onOpenBooking={() => handleOpenBooking()} />

      {/* Main Page Core blocks */}
      <main>
        
        {/* Dynamic Hero banner visual panel */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* 10 Specialties catalog cabinet */}
        <Services onSelectService={(serviceId) => handleOpenBooking(serviceId)} />

        {/* Interactive Symptom Troubleshooting Estimator tool */}
        <ServiceEstimator onSelectService={(serviceId) => handleOpenBooking(serviceId)} />

        {/* Six value cards highlighting trust & quality parts */}
        <WhyChooseUs />

        {/* 4 stage service process blueprint step map */}
        <Process />

        {/* Aggregate Ratings & User Live Review Streamer */}
        <Testimonials />

        {/* Regional town coverage details */}
        <ServiceArea />

        {/* Complete live search accordion inquiries */}
        <FAQs />

        {/* Map integration & active mail dispatcher */}
        <ContactForm />

      </main>

      {/* Corporate compliant SEO footer */}
      <Footer />

      {/* Proactive booking ticket generator overlay modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        preSelectedServiceId={preSelectedServiceId}
      />

    </div>
  );
}
