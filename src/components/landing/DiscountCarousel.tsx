'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Copy, Check, ExternalLink } from 'lucide-react';
import { GlassCard, Button } from '@/components/ui';
import type { DiscountCodeWithFirm } from '@/lib/supabase/types';

interface DiscountCarouselProps {
  discounts: DiscountCodeWithFirm[];
}

export function DiscountCarousel({ discounts }: DiscountCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [autoPlay, setAutoPlay] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % discounts.length);
  }, [discounts.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + discounts.length) % discounts.length);
  };

  const copyCode = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  useEffect(() => {
    if (!autoPlay || discounts.length <= 1) return;

    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [autoPlay, discounts.length, nextSlide]);

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'No expiration';
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return 'Expired';
    if (diffDays === 1) return 'Expires tomorrow';
    if (diffDays <= 7) return `${diffDays} days left`;
    return `Expires ${date.toLocaleDateString()}`;
  };

  if (discounts.length === 0) {
    return (
      <section id="discounts" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
            Featured <span className="gradient-text">Discounts</span>
          </h2>
          <p className="text-gray-400 text-center">
            No discount codes available at the moment. Check back soon!
          </p>
        </div>
      </section>
    );
  }

  const currentDiscount = discounts[currentIndex];

  return (
    <section
      id="discounts"
      className="py-20"
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Featured <span className="gradient-text">Discounts</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Save big on your prop firm evaluations with these exclusive discount
            codes. Updated daily!
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Arrows */}
          {discounts.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-3 glass-button rounded-full"
                aria-label="Previous discount"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-3 glass-button rounded-full"
                aria-label="Next discount"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Carousel Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard glow className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  {/* Discount Badge */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="w-32 h-32 rounded-full bg-gradient-accent flex items-center justify-center animate-glow-pulse">
                        <div className="text-center">
                          <span className="text-4xl font-bold">
                            {currentDiscount.discount_percent}%
                          </span>
                          <span className="block text-sm">OFF</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Discount Details */}
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">
                      {currentDiscount.prop_firms?.name || 'Unknown Firm'}
                    </h3>
                    <p className="text-gray-400 mb-4">
                      {currentDiscount.description || 'Exclusive discount code'}
                    </p>

                    {/* Code Display */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
                      <div className="flex items-center gap-2 bg-dark-primary/50 px-6 py-3 rounded-xl border border-primary-500/30">
                        <code className="text-xl font-mono text-primary-500">
                          {currentDiscount.code}
                        </code>
                        <button
                          onClick={() => copyCode(currentDiscount.code)}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          aria-label="Copy code"
                        >
                          {copiedCode === currentDiscount.code ? (
                            <Check className="w-5 h-5 text-green-400" />
                          ) : (
                            <Copy className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                      {currentDiscount.prop_firms?.website_url && (
                        <a
                          href={currentDiscount.prop_firms.website_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="primary" icon={<ExternalLink className="w-4 h-4" />}>
                            Use Code
                          </Button>
                        </a>
                      )}
                    </div>

                    {/* Expiration */}
                    <div className="flex items-center justify-center md:justify-start gap-4 text-sm">
                      <span
                        className={`px-3 py-1 rounded-full ${
                          formatDate(currentDiscount.expiration_date) === 'Expired'
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-green-500/20 text-green-400'
                        }`}
                      >
                        {formatDate(currentDiscount.expiration_date)}
                      </span>
                      {currentDiscount.usage_limit && (
                        <span className="text-gray-400">
                          {currentDiscount.usage_limit - currentDiscount.usage_count} uses left
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          {discounts.length > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {discounts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-primary-500 w-8'
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
