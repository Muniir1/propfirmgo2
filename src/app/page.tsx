import { createServerSupabaseClient } from '@/lib/supabase/server';
import { HeroSection } from '@/components/landing/HeroSection';
import { DiscountCarousel } from '@/components/landing/DiscountCarousel';
import { ComparisonTable } from '@/components/landing/ComparisonTable';
import type { PropFirmWithDiscounts, DiscountCodeWithFirm } from '@/lib/supabase/types';

async function getFirmsWithDiscounts(): Promise<PropFirmWithDiscounts[]> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from('prop_firms')
    .select(`
      *,
      discount_codes (*)
    `)
    .eq('is_active', true)
    .order('rating', { ascending: false });

  if (error) {
    console.error('Error fetching firms:', error);
    return [];
  }

  return data as PropFirmWithDiscounts[];
}

async function getFeaturedDiscounts(): Promise<DiscountCodeWithFirm[]> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from('discount_codes')
    .select(`
      *,
      prop_firms (*)
    `)
    .eq('is_active', true)
    .gte('expiration_date', new Date().toISOString())
    .order('discount_percent', { ascending: false })
    .limit(10);

  if (error) {
    console.error('Error fetching discounts:', error);
    return [];
  }

  return data as DiscountCodeWithFirm[];
}

export default async function HomePage() {
  const [firms, discounts] = await Promise.all([
    getFirmsWithDiscounts(),
    getFeaturedDiscounts(),
  ]);

  return (
    <>
      <HeroSection />
      <DiscountCarousel discounts={discounts} />
      <ComparisonTable firms={firms} />

      {/* Firms Grid Section */}
      <section className="py-20 bg-dark-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              All <span className="gradient-text">Prop Firms</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Browse our complete directory of prop trading firms. Find the perfect
              match for your trading strategy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {firms.map((firm) => (
              <div key={firm.id} className="glass-card-hover p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center text-lg font-bold">
                    {firm.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{firm.name}</h3>
                    <div className="text-sm text-primary-500">
                      Up to {firm.profit_split}% profit split
                    </div>
                  </div>
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {firm.description || 'A trusted prop trading firm.'}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {firm.platforms?.slice(0, 3).map((platform) => (
                    <span
                      key={platform}
                      className="px-2 py-1 text-xs bg-white/10 rounded"
                    >
                      {platform}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <svg
                      className="w-4 h-4 text-yellow-400 fill-yellow-400"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="text-sm">
                      {firm.rating?.toFixed(1) || 'N/A'}
                    </span>
                  </div>

                  {firm.discount_codes && firm.discount_codes.length > 0 && (
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                      {Math.max(
                        ...firm.discount_codes.map((dc) => dc.discount_percent)
                      )}
                      % OFF
                    </span>
                  )}
                </div>

                {firm.website_url && (
                  <a
                    href={firm.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mt-4 text-center btn-primary text-sm py-2"
                  >
                    Visit Website
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass-card p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Ready to Start Trading?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of traders who have saved on their prop firm
              evaluations. Sign up for free to get exclusive deals and alerts.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/auth/signup" className="btn-primary text-lg px-8 py-4">
                Sign Up Free
              </a>
              <a
                href="#discounts"
                className="glass-button text-lg px-8 py-4"
              >
                View Discounts
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
