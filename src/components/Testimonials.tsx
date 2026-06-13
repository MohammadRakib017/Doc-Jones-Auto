import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, PenTool, Check, ThumbsUp } from 'lucide-react';
import { REALISTIC_TESTIMONIALS, SERVICES } from '../data';
import { Testimonial } from '../types';

export default function Testimonials() {
  const [reviews, setReviews] = useState<Testimonial[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [helpfulCounts, setHelpfulCounts] = useState<Record<string, number>>({});

  // Form states
  const [newName, setNewName] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState('');
  const [newService, setNewService] = useState(SERVICES[0].title);
  const [isAddedSuccess, setIsAddedSuccess] = useState(false);

  useEffect(() => {
    const local = localStorage.getItem('doc_jones_reviews');
    if (local) {
      setReviews(JSON.parse(local));
    } else {
      setReviews(REALISTIC_TESTIMONIALS);
    }
  }, []);

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newText) return;

    const newRevItem: Testimonial = {
      id: 'custom-' + Date.now(),
      name: newName,
      rating: newRating,
      date: 'Just now',
      text: newText,
      serviceReceived: newService,
      isVerified: true
    };

    const updated = [newRevItem, ...reviews];
    setReviews(updated);
    localStorage.setItem('doc_jones_reviews', JSON.stringify(updated));

    // Reset
    setNewName('');
    setNewRating(5);
    setNewText('');
    setIsAddedSuccess(true);
    setTimeout(() => {
      setIsAddedSuccess(false);
      setShowAddForm(false);
    }, 2000);
  };

  const handleHelpfulClick = (id: string) => {
    if (helpfulCounts[id]) return; // limit 1
    setHelpfulCounts(prev => ({ ...prev, [id]: 1 }));
  };

  // Average Calculations
  const averageRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)).toFixed(1);
  const fiveStarsCount = reviews.filter(r => r.rating === 5).length;
  const fiveStarPct = Math.round((fiveStarsCount / (reviews.length || 1)) * 100);

  return (
    <section className="py-20 bg-black border-t border-bento-border" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3.5 mb-14">
          <span className="text-xs font-bold text-bento-red uppercase tracking-widest block font-mono">CUSTOMER STORIES</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-white uppercase">
            Niagara Falls <span className="text-bento-red">Reviews Center</span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm">
            Genuine local stories from our clients. Read why we are standard for vehicle mechanics and differential alignment repairs.
          </p>
        </div>

        {/* Aggregate Stats Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-bento-card p-6 sm:p-8 rounded-2xl border border-bento-border mb-12">
          
          {/* Main big average */}
          <div className="lg:col-span-4 text-center space-y-2 border-b lg:border-b-0 lg:border-r border-bento-border pb-6 lg:pb-0 lg:pr-8">
            <p className="text-sm font-bold text-neutral-400 uppercase tracking-wider font-mono">Average Customer Score</p>
            <div className="text-5xl sm:text-6xl font-black text-white leading-none font-mono">
              {averageRating}
            </div>
            <div className="flex gap-1 justify-center py-1">
              {[...Array(5)].map((_, i) => {
                const filled = i < Math.round(Number(averageRating));
                return (
                  <Star key={i} className={`h-5 w-5 ${filled ? 'fill-amber-500 text-amber-500' : 'text-neutral-800'}`} />
                );
              })}
            </div>
            <p className="text-xs text-neutral-550 text-neutral-500 font-medium font-mono">Based on {reviews.length} local submissions</p>
          </div>

          {/* Graphical distribution */}
          <div className="lg:col-span-4 space-y-3.5 px-0 sm:px-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-neutral-450 font-bold uppercase tracking-wider font-mono">
                <span>5-Star Ratings</span>
                <span>{fiveStarPct}%</span>
              </div>
              <div className="w-full bg-neutral-950 rounded-full h-3 overflow-hidden border border-bento-border">
                <div className="bg-bento-red h-full rounded-full transition-all duration-500" style={{ width: `${fiveStarPct}%` }} />
              </div>
            </div>
            <p className="text-xs text-neutral-400 leading-normal">
              Overwhelmingly, our customers praise our **Honest Pricing** guidelines and straightforward mechanical diagnostic inspections.
            </p>
          </div>

          {/* Action button trigger form */}
          <div className="lg:col-span-4 text-center lg:text-right">
            {!showAddForm ? (
              <button
                onClick={() => setShowAddForm(true)}
                className="inline-flex items-center gap-2 bg-bento-red hover:bg-bento-red-hover text-white font-bold font-mono text-xs uppercase tracking-widest px-6 py-4 rounded-xl shadow-lg transition cursor-pointer"
              >
                <PenTool className="h-4 w-4 text-white" />
                <span>Write a Store Review</span>
              </button>
            ) : (
              <button
                onClick={() => setShowAddForm(false)}
                className="inline-flex items-center gap-2 bg-black border border-bento-border text-neutral-400 font-bold text-xs px-5 py-3 rounded-xl hover:text-white transition cursor-pointer"
              >
                <span>Collapse Form Workspace</span>
              </button>
            )}
          </div>

        </div>

        {/* Expandable Leave a Review Form Workspace */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden mb-12"
            >
              <div className="bg-bento-card rounded-2xl border border-bento-red/30 p-6 md:p-8 space-y-5">
                <div className="border-b border-bento-border pb-3 flex items-center justify-between">
                  <h3 className="text-base font-display font-black text-white uppercase tracking-tight flex items-center gap-2">
                    <PenTool className="h-4.5 w-4.5 text-bento-red" /> Write Your Trusted Experience
                  </h3>
                  <span className="text-[10px] font-mono text-neutral-500 font-bold uppercase">NIAGARA COMMUNITY BLOG</span>
                </div>

                {isAddedSuccess ? (
                  <div className="py-6 text-center space-y-3 bg-neutral-900 rounded-xl border border-bento-red/25">
                    <div className="w-10 h-10 bg-bento-red text-white border border-bento-border rounded-full flex items-center justify-center mx-auto">
                      <Check className="h-5 w-5 stroke-[3px]" />
                    </div>
                    <p className="text-sm text-white font-bold font-display">Review Added Successfully!</p>
                    <p className="text-xs text-neutral-400">Updating averages system metrics...</p>
                  </div>
                ) : (
                  <form onSubmit={handleAddReviewSubmit} className="space-y-4" id="testimonial-write-form">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      
                      {/* Name */}
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-neutral-500 tracking-wider mb-1.5 font-mono">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Arthur M."
                          value={newName}
                          onChange={e => setNewName(e.target.value)}
                          className="w-full bg-black rounded-lg border border-bento-border px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-bento-red transition"
                        />
                      </div>

                      {/* Service select */}
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-neutral-500 tracking-wider mb-1.5 font-mono">
                          Service Received
                        </label>
                        <select
                          value={newService}
                          onChange={e => setNewService(e.target.value)}
                          className="w-full bg-black rounded-lg border border-bento-border px-3.5 py-2.5 text-xs text-neutral-300 focus:outline-none focus:border-bento-red cursor-pointer transition select-none"
                        >
                          {SERVICES.map(srv => (
                            <option key={srv.id} value={srv.title} className="bg-black">
                              {srv.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Stars */}
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-neutral-500 tracking-wider mb-1.5 font-mono">
                          Star Score ({newRating} Stars)
                        </label>
                        <div className="flex bg-black rounded-lg border border-bento-border p-2 justify-around">
                          {[1, 2, 3, 4, 5].map(st => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => setNewRating(st)}
                              className="text-amber-500 hover:scale-110 transition cursor-pointer"
                            >
                              <Star className={`h-5 w-5 ${st <= newRating ? 'fill-amber-500' : 'text-neutral-800'}`} />
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* text */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-neutral-400 tracking-wider mb-1.5 font-mono">
                        Your honest review experience
                      </label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Write details of your experience with Doc Jones Auto..."
                        value={newText}
                        onChange={e => setNewText(e.target.value)}
                        className="w-full bg-black rounded-lg border border-bento-border px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-bento-red transition"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="px-4 py-2 border border-bento-border hover:bg-neutral-900 rounded-lg text-xs text-neutral-400 transition cursor-pointer font-mono"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-bento-red hover:bg-bento-red-hover text-white font-mono text-xs uppercase tracking-wider px-6 py-2.5 rounded-lg transition cursor-pointer"
                      >
                        Publish Review Now
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live reviews lists */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="testimonials-list-grid">
          {reviews.map(item => (
            <div
              key={item.id}
              className="bg-bento-card p-6 rounded-2xl border border-bento-border hover:border-bento-border-hover transition flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Meta details */}
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-display font-bold text-white text-sm uppercase tracking-wide">{item.name}</h4>
                    <p className="text-[10px] text-neutral-500 font-mono">{item.date}</p>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${i < item.rating ? 'fill-amber-500 text-amber-500' : 'text-neutral-800'}`}
                        />
                      ))}
                    </div>
                    {item.isVerified && (
                      <span className="flex items-center gap-1 text-[9px] font-mono text-green-500 uppercase font-bold">
                        <ShieldCheck className="h-3 w-3" /> VERIFIED CUSTOMER
                      </span>
                    )}
                  </div>
                </div>

                {/* Received Service flag */}
                <div className="bg-black inline-block px-2.5 py-1 rounded-md border border-bento-border">
                  <span className="text-[10px] text-neutral-400">
                    Service: <span className="text-white font-bold uppercase tracking-tight">{item.serviceReceived}</span>
                  </span>
                </div>

                {/* Body review content */}
                <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed italic">
                  "{item.text}"
                </p>
              </div>

              {/* Helpful vote strip */}
              <div className="pt-4 mt-4 border-t border-bento-border/50 flex items-center justify-between text-[11px] text-neutral-550 text-neutral-500">
                <span>Was this story helpful to you?</span>
                <button
                  onClick={() => handleHelpfulClick(item.id)}
                  className={`flex items-center gap-1 hover:text-bento-red transition cursor-pointer pb-0.5 ${
                    helpfulCounts[item.id] ? 'text-bento-red font-bold' : ''
                  }`}
                >
                  <ThumbsUp className="h-3.5 w-3.5" />
                  <span>Helpful ({helpfulCounts[item.id] ? 1 : 0})</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
