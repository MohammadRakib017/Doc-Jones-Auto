import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');

  const categories = ['All', 'Maintenance', 'Diagnostics', 'Safety', 'Billing'];

  // Filtration logic
  const filteredFaqs = FAQS.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <section className="py-20 bg-black border-t border-bento-border" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center space-y-3.5 mb-12">
          <span className="text-xs font-bold text-bento-red uppercase tracking-widest block font-mono">HAVE QUESTIONS?</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white uppercase">
            Frequently Asked <span className="text-bento-red">Inquiries</span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm">
            Everything you need to know about fluid changes, engine light parameters, and honest mechanical estimates.
          </p>
        </div>

        {/* Dynamic Search & Category Filters */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-500">
              <Search className="h-4.5 w-4.5" />
            </span>
            <input
              type="text"
              placeholder="Search diagnostic or service questions... (e.g. brakes, engine, oil)"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-bento-card rounded-xl border border-bento-border pl-11 pr-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-bento-red transition"
              aria-label="Filter FAQs by text query"
            />
          </div>

          {/* Categories pills list */}
          <div className="flex flex-wrap gap-2 items-center justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-bento-red border-bento-red text-white font-extrabold font-mono'
                    : 'bg-black border-bento-border text-neutral-450 hover:border-neutral-700 hover:text-white font-mono'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions stream */}
        <div className="space-y-3" id="faqs-stream" role="presentation">
          <AnimatePresence initial={false}>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map(item => {
                const isExpanded = expandedId === item.id;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isExpanded
                        ? 'border-bento-red bg-bento-card level-shadow'
                        : 'border-bento-border bg-black hover:bg-bento-card'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      className="w-full px-5 py-4.5 text-left flex justify-between items-center gap-4 focus:outline-none cursor-pointer"
                      aria-expanded={isExpanded}
                    >
                      <span className="font-display font-medium text-sm text-white tracking-wide uppercase">
                        {item.question}
                      </span>
                      <span className={`p-1 rounded bg-bento-card-light text-neutral-400 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-bento-red' : ''}`}>
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-neutral-400 border-t border-bento-border/40 leading-relaxed font-normal">
                            <p className="bg-black p-4 rounded-xl border border-bento-border">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 bg-bento-card rounded-2xl border border-bento-border">
                <p className="text-neutral-500 text-sm font-mono text-xs">No FAQ entries match your active query. Try searching simple words like **oil** or **brakes**.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
