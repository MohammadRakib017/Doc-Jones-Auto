import React, { useState } from 'react';
import { Phone, Mail, MapPin, Facebook, Send, Check, Clock, ShieldAlert } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicle: '',
    service: SERVICES[0].title,
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending form dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset form save
      setFormData({
        name: '',
        phone: '',
        email: '',
        vehicle: '',
        service: SERVICES[0].title,
        message: ''
      });

      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section className="py-20 bg-black border-t border-bento-border" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title area */}
        <div className="text-center space-y-3 mb-14">
          <span className="text-xs font-bold text-bento-red uppercase tracking-widest block font-mono font-bold">CONTACT & DIRECTIONS</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-white uppercase">
            Let's Get You <span className="text-bento-red">Back on the Road</span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm">
            Reach out via our online dispatch form or stop by our clean Stanley Ave workshop. We are ready to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Block: Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact details */}
            <div className="bg-bento-card p-6 rounded-2xl border border-bento-border space-y-6">
              <h3 className="font-display font-bold text-white text-lg uppercase tracking-tight">Doc Jones Auto</h3>
              
              <div className="space-y-4 text-xs sm:text-sm">
                
                {/* Phone callout */}
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-start gap-4 group text-neutral-300 hover:text-white transition"
                >
                  <div className="bg-bento-card-light border border-bento-border p-2.5 rounded-xl text-bento-red group-hover:bg-bento-red group-hover:text-white transition shrink-0">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-neutral-500 block font-mono">Phone Desk</span>
                    <span className="font-bold underline decoration-bento-red/40 group-hover:decoration-bento-red font-mono">{BUSINESS_INFO.phoneDisplay}</span>
                  </div>
                </a>

                {/* Email callout */}
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-start gap-4 group text-neutral-300 hover:text-white transition"
                >
                  <div className="bg-bento-card-light border border-bento-border p-2.5 rounded-xl text-bento-red group-hover:bg-bento-red group-hover:text-white transition shrink-0">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-neutral-500 block font-mono">E-Mail Address</span>
                    <span className="font-bold underline decoration-bento-red/40 group-hover:decoration-bento-red font-mono">{BUSINESS_INFO.email}</span>
                  </div>
                </a>

                {/* Address MapPin */}
                <div className="flex items-start gap-4 text-neutral-300">
                  <div className="bg-bento-card-light border border-bento-border p-2.5 rounded-xl text-bento-red shrink-0">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-neutral-500 block font-mono">Repair Facility</span>
                    <span className="font-bold leading-normal block">{BUSINESS_INFO.addressShort}</span>
                    <span className="text-[11px] text-neutral-500 block">Postal Code: L2E 4Z2</span>
                  </div>
                </div>

                {/* Hours tracker */}
                <div className="flex items-start gap-4 text-neutral-300">
                  <div className="bg-bento-card-light border border-bento-border p-2.5 rounded-xl text-bento-red shrink-0">
                    <Clock className="h-4.5 w-4.5" />
                  </div>
                  <div className="space-y-1.5 w-full">
                    <span className="text-[10px] uppercase font-bold text-neutral-500 block font-mono">Business Hours</span>
                    <div className="space-y-1 font-bold text-xs">
                      {BUSINESS_INFO.hours.map((h, i) => (
                        <p key={i} className="flex justify-between border-b border-bento-border pb-0.5 text-neutral-350">
                          <span>{h.days}:</span>
                          <span className="text-white font-mono">{h.time}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Special Facebook anchor */}
                <a
                  href={BUSINESS_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-black border border-bento-border hover:border-blue-600/40 hover:bg-neutral-900 p-3 rounded-xl transition text-xs font-semibold text-neutral-300 hover:text-white"
                >
                  <Facebook className="h-4 w-4 text-blue-500 fill-blue-500/10" />
                  <span className="font-mono text-xs text-neutral-400">Connect on Our Official Facebook Page</span>
                </a>

              </div>

            </div>

            {/* Google map iframe wrapper */}
            <div className="rounded-2xl border border-bento-border overflow-hidden bg-bento-card h-64 shadow-md leading-none">
              <iframe
                title="Doc Jones Auto Map Location"
                src="https://maps.google.com/maps?q=4169%20Stanley%20Ave,%20Niagara%20Falls,%20ON%20L2E%204Z2&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

          {/* Right Block: Dynamic Dispatch form */}
          <div className="lg:col-span-7 bg-bento-card p-6 sm:p-8 rounded-2xl border border-bento-border flex flex-col justify-between">
            <div className="space-y-4">
              <div className="border-b border-bento-border pb-3 flex justify-between items-center">
                <h3 className="font-display font-medium text-white text-base uppercase tracking-tight">Direct Inquiry Desk</h3>
                <span className="text-[9px] uppercase font-bold font-mono tracking-wider px-2 py-0.5 bg-black text-neutral-400 border border-bento-border rounded">
                  Usually Responds within 1 hour
                </span>
              </div>

              {isSuccess ? (
                <div className="py-12 text-center space-y-4" id="contact-success-notification">
                  <div className="w-12 h-12 bg-green-950 text-green-500 rounded-full flex items-center justify-center mx-auto border border-green-905">
                    <Check className="h-6 w-6 stroke-[3px]" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-white font-bold text-sm font-display">Message Transmitted Securely!</p>
                    <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                      Thank you. Your repair inquiry was sent directly to our shop foreman. We will reach back shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" id="contact-foreman-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Name */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-500 tracking-wider mb-1.5 font-mono font-bold">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Dave Carter"
                        value={formData.name}
                        onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                        className="w-full bg-black rounded-lg border border-bento-border px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-bento-red transition"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-500 tracking-wider mb-1.5 font-mono font-bold">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(905) 555-9876"
                        value={formData.phone}
                        onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                        className="w-full bg-black rounded-lg border border-bento-border px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-bento-red transition"
                      />
                    </div>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Email */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-550 tracking-wider mb-1.5 font-mono font-bold">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="dave@gmail.com"
                        value={formData.email}
                        onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                        className="w-full bg-black rounded-lg border border-bento-border px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-bento-red transition"
                      />
                    </div>

                    {/* Vehicle */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-550 tracking-wider mb-1.5 font-mono font-bold">
                        Vehicle Make & Model *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 2015 Ford F-150 4x4"
                        value={formData.vehicle}
                        onChange={e => setFormData(p => ({ ...p, vehicle: e.target.value }))}
                        className="w-full bg-black rounded-lg border border-bento-border px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-bento-red transition"
                      />
                    </div>

                  </div>

                  {/* Services Choice */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-neutral-500 tracking-wider mb-1.5 font-mono font-bold">
                      Service Category Needed *
                    </label>
                    <select
                      value={formData.service}
                      onChange={e => setFormData(p => ({ ...p, service: e.target.value }))}
                      className="w-full bg-black rounded-lg border border-bento-border px-3.5 py-3 text-xs text-neutral-300 focus:outline-none focus:border-bento-red cursor-pointer transition select-none"
                    >
                      {SERVICES.map(srv => (
                        <option key={srv.id} value={srv.title} className="bg-black">
                          {srv.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-neutral-550 tracking-wider mb-1.5 font-mono font-bold">
                      Describe your issues, requests, or symptoms
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Input any notes or warning signals your vehicle has shown..."
                      value={formData.message}
                      onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                      className="w-full bg-black rounded-lg border border-bento-border px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-bento-red transition"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto bg-bento-red hover:bg-bento-red-hover text-white font-bold font-mono text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-lg shadow-bento-red/10 active:translate-y-0.5 transition cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Dispatching...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Send Inquiry Details</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}
            </div>

            {/* Shield disclaimer */}
            <div className="mt-6 pt-4 border-t border-bento-border/60 flex items-start gap-2.5 text-[10px] text-neutral-500 max-w-lg leading-normal">
              <ShieldAlert className="h-4 w-4 text-neutral-600 shrink-0 mt-0.5" />
              <span>
                By submitting this form on our website, your vehicle specifications are processed with strict privacy protocol. We never trade or transmit client phone information to auxiliary marketing agencies.
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
