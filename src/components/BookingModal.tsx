import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Car, Check, ArrowRight } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../data';
import { Booking } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedServiceId?: string;
}

export default function BookingModal({ isOpen, onClose, preSelectedServiceId }: BookingModalProps) {
  const [formData, setFormData] = useState<Booking>({
    name: '',
    phone: '',
    email: '',
    vehicleMakeModel: '',
    serviceNeeded: preSelectedServiceId || SERVICES[0].id,
    preferredDate: '',
    preferredTimeSlot: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  React.useEffect(() => {
    if (preSelectedServiceId) {
      setFormData(prev => ({ ...prev, serviceNeeded: preSelectedServiceId }));
    }
  }, [preSelectedServiceId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate database write
    setTimeout(() => {
      const generatedTicket = 'DJA-' + Math.floor(100000 + Math.random() * 900000);
      setTicketNumber(generatedTicket);

      // Save into LocalStorage for tracking
      const existing = JSON.parse(localStorage.getItem('doc_jones_bookings') || '[]');
      existing.push({
        ...formData,
        id: generatedTicket,
        dateCreated: new Date().toISOString(),
        status: 'Scheduled'
      });
      localStorage.setItem('doc_jones_bookings', JSON.stringify(existing));

      setIsLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const selectedServiceObj = SERVICES.find(s => s.id === formData.serviceNeeded) || SERVICES[0];

  const timeSlots = [
    '8:00 AM - 10:00 AM',
    '10:00 AM - 12:00 PM',
    '12:00 PM - 2:00 PM',
    '2:00 PM - 4:00 PM',
    '4:00 PM - 5:00 PM'
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto" id="booking-modal-overlay">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative z-10 w-full max-w-2xl bg-bento-card shadow-2xl rounded-2xl overflow-hidden m-4 border border-bento-border"
            id="booking-modal-content"
          >
            {/* Header */}
            <div className="relative bg-black text-white p-6 border-b border-bento-border">
              <div className="absolute top-0 right-0 h-1 w-full bg-bento-red" />
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-display font-black tracking-tight text-white flex items-center gap-2 uppercase">
                    <Calendar className="text-bento-red h-5 w-5" /> Schedule Service
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">Book your appointment at our Stanley Ave location</p>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-full bg-bento-card-light p-2 text-neutral-400 hover:text-white-600 hover:bg-neutral-800 hover:text-white transition cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 max-h-[80vh] overflow-y-auto bg-black text-white">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5" id="booking-form">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 tracking-wider mb-1.5 font-mono">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                        className="w-full bg-bento-card rounded-lg border border-bento-border px-3.5 py-2 text-sm text-white focus:outline-none focus:border-bento-red transition"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 tracking-wider mb-1.5 font-mono">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(905) 555-1234"
                        value={formData.phone}
                        onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                        className="w-full bg-bento-card rounded-lg border border-bento-border px-3.5 py-2 text-sm text-white focus:outline-none focus:border-bento-red transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 tracking-wider mb-1.5 font-mono">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="johndoe@email.com"
                        value={formData.email}
                        onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                        className="w-full bg-bento-card rounded-lg border border-bento-border px-3.5 py-2 text-sm text-white focus:outline-none focus:border-bento-red transition"
                      />
                    </div>

                    {/* Vehicle info */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 tracking-wider mb-1.5 font-mono">
                        Vehicle Year, Make, Model *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500">
                          <Car className="h-4 w-4" />
                        </span>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 2018 Jeep Wrangler 4x4"
                          value={formData.vehicleMakeModel}
                          onChange={e => setFormData(p => ({ ...p, vehicleMakeModel: e.target.value }))}
                          className="w-full bg-bento-card rounded-lg border border-bento-border pl-10 pr-3.5 py-2 text-sm text-white focus:outline-none focus:border-bento-red transition"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Service Selection */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-neutral-400 tracking-wider mb-1.5 font-mono">
                      Service Category *
                    </label>
                    <select
                      value={formData.serviceNeeded}
                      onChange={e => setFormData(p => ({ ...p, serviceNeeded: e.target.value }))}
                      className="w-full bg-bento-card rounded-lg border border-bento-border px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-bento-red bg-bento-card cursor-pointer transition select-none"
                    >
                      {SERVICES.map(srv => (
                        <option key={srv.id} value={srv.id} className="bg-black text-white">
                          {srv.title} (Est: {srv.priceEstimateRange})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Preferred Date */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 tracking-wider mb-1.5 font-mono">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.preferredDate}
                        onChange={e => setFormData(p => ({ ...p, preferredDate: e.target.value }))}
                        className="w-full bg-bento-card rounded-lg border border-bento-border px-3.5 py-2 text-sm text-white focus:outline-none focus:border-bento-red transition"
                      />
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 tracking-wider mb-1.5 font-mono">
                        Preferred Time Slot *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500">
                          <Clock className="h-4 w-4" />
                        </span>
                        <select
                          required
                          value={formData.preferredTimeSlot}
                          onChange={e => setFormData(p => ({ ...p, preferredTimeSlot: e.target.value }))}
                          className="w-full bg-bento-card rounded-lg border border-bento-border pl-10 pr-3.5 py-2 text-sm text-white focus:outline-none focus:border-bento-red bg-bento-card cursor-pointer transition select-none"
                        >
                          <option value="" className="bg-black">Select a time slot...</option>
                          {timeSlots.map(slot => (
                            <option key={slot} value={slot} className="bg-black">
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-neutral-500 tracking-wider mb-1.5 font-mono">
                      Describe Symptoms/Requests (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us what issues your car is having or any specific repair goals you have..."
                      value={formData.message}
                      onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                      className="w-full bg-bento-card rounded-lg border border-bento-border px-3.5 py-2 text-sm text-white focus:outline-none focus:border-bento-red transition"
                    />
                  </div>

                  {/* Selected service visual summary card */}
                  <div className="bg-bento-card-light px-4 py-3 rounded-xl border border-bento-border flex items-start gap-3">
                    <span className="p-1 px-2 rounded bg-black font-mono text-[10px] font-bold text-bento-red uppercase mt-0.5 border border-bento-border">
                      Estimated Cost
                    </span>
                    <div className="text-xs text-neutral-450 text-neutral-400">
                      <p className="font-bold text-white uppercase tracking-tight">
                        {selectedServiceObj.title}: <span className="text-bento-red font-mono">{selectedServiceObj.priceEstimateRange}</span>
                      </p>
                      <p className="mt-0.5">Note: Final diagnosis will confirm the repair cost before any work begins on your vehicle.</p>
                    </div>
                  </div>

                  {/* Submission Button */}
                  <div className="pt-2 flex justify-end gap-3.5">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider text-neutral-455 text-neutral-400 hover:text-white transition font-mono cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="bg-bento-red hover:bg-bento-red-hover text-white font-mono text-xs uppercase tracking-widest px-7 py-3 rounded-lg shadow-lg shadow-bento-red/20 active:translate-y-0.5 transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          Confirm Booking <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                /* Success Notification Ticket visual */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-6 px-4 text-center space-y-6 bg-black"
                  id="booking-success-view"
                >
                  <div className="w-16 h-16 bg-bento-card-light text-green-500 rounded-full flex items-center justify-center mx-auto border border-green-500/20">
                    <Check className="h-8 w-8 stroke-[3px]" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-2xl font-display font-black text-white uppercase">Appointment Requested!</h4>
                    <p className="text-neutral-450 text-sm max-w-sm mx-auto">
                      Thank you, <span className="font-bold text-white">{formData.name}</span>. We have reserved your provisional time slot. Our service desk will contact you via text/phone to confirm.
                    </p>
                  </div>

                  {/* Ticket design */}
                  <div className="bg-bento-card rounded-xl border border-dashed border-bento-border p-5 text-left max-w-md mx-auto space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-bento-border">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 font-mono">Ticket Number</span>
                        <p className="font-mono text-base font-bold text-bento-red">{ticketNumber}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 font-mono">Current Status</span>
                        <p className="text-[10px] text-amber-500 font-bold bg-black px-2.5 py-1 rounded-md border border-amber-500/20 inline-block font-mono uppercase tracking-tight">
                          Pending Confirmation
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 text-xs">
                      <div>
                        <span className="text-neutral-500 block font-mono uppercase text-[9px] font-bold">Vehicle</span>
                        <span className="font-bold text-white">{formData.vehicleMakeModel}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block font-mono uppercase text-[9px] font-bold">Service Requested</span>
                        <span className="font-bold text-white">{selectedServiceObj.title}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block font-mono uppercase text-[9px] font-bold">Date Selected</span>
                        <span className="font-bold text-white">{formData.preferredDate}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block font-mono uppercase text-[9px] font-bold">Time Window</span>
                        <span className="font-bold text-white">{formData.preferredTimeSlot}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-bento-border text-center">
                      <p className="text-[11px] text-neutral-400">
                        Need to make changes? Call us directly: <span className="text-bento-red font-bold font-mono">{BUSINESS_INFO.phoneDisplay}</span>
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={() => {
                        window.print();
                      }}
                      className="px-4 py-2 bg-bento-card-light border border-bento-border hover:bg-neutral-800 rounded-lg text-xs font-bold text-neutral-300 transition cursor-pointer font-mono uppercase tracking-wider"
                    >
                      Print Receipt
                    </button>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        onClose();
                      }}
                      className="bg-bento-red hover:bg-bento-red-hover px-6 py-2 rounded-lg text-xs font-bold text-white transition cursor-pointer font-mono uppercase tracking-wider"
                    >
                      Back to Homepage
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
