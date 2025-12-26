import { createServerSupabaseClient } from '@/lib/supabase/server';
import { GlassCard } from '@/components/ui';
import { Building2, Ticket, Users, TrendingUp } from 'lucide-react';

async function getStats() {
  const supabase = await createServerSupabaseClient();

  const [firmsResult, discountsResult, usersResult] = await Promise.all([
    supabase.from('prop_firms').select('id', { count: 'exact' }),
    supabase.from('discount_codes').select('id, usage_count', { count: 'exact' }),
    supabase.from('user_profiles').select('id', { count: 'exact' }),
  ]);

  const totalRedemptions =
    discountsResult.data?.reduce((sum, d) => sum + (d.usage_count || 0), 0) || 0;

  return {
    totalFirms: firmsResult.count || 0,
    totalDiscounts: discountsResult.count || 0,
    totalUsers: usersResult.count || 0,
    totalRedemptions,
  };
}

async function getRecentActivity() {
  const supabase = await createServerSupabaseClient();

  const { data: recentFirms } = await supabase
    .from('prop_firms')
    .select('id, name, created_at')
    .order('created_at', { ascending: false })
    .limit(5);

  const { data: recentDiscounts } = await supabase
    .from('discount_codes')
    .select('id, code, discount_percent, created_at, prop_firms(name)')
    .order('created_at', { ascending: false })
    .limit(5);

  return { recentFirms, recentDiscounts };
}

export default async function AdminDashboard() {
  const stats = await getStats();
  const { recentFirms, recentDiscounts } = await getRecentActivity();

  const statCards = [
    {
      label: 'Total Firms',
      value: stats.totalFirms,
      icon: Building2,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
    },
    {
      label: 'Active Discounts',
      value: stats.totalDiscounts,
      icon: Ticket,
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
    },
    {
      label: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20',
    },
    {
      label: 'Code Redemptions',
      value: stats.totalRedemptions,
      icon: TrendingUp,
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/20',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">
          Welcome to the PropFirmGo admin dashboard.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => (
          <GlassCard key={stat.label} className="p-6">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-gray-400">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Firms */}
        <GlassCard className="p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Firms</h2>
          <div className="space-y-4">
            {recentFirms?.map((firm) => (
              <div
                key={firm.id}
                className="flex items-center justify-between py-3 border-b border-white/10 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-accent flex items-center justify-center text-sm font-bold">
                    {firm.name.charAt(0)}
                  </div>
                  <span>{firm.name}</span>
                </div>
                <span className="text-sm text-gray-400">
                  {new Date(firm.created_at).toLocaleDateString()}
                </span>
              </div>
            ))}
            {!recentFirms?.length && (
              <p className="text-gray-400 text-sm">No firms added yet.</p>
            )}
          </div>
        </GlassCard>

        {/* Recent Discounts */}
        <GlassCard className="p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Discounts</h2>
          <div className="space-y-4">
            {recentDiscounts?.map((discount: { id: string; code: string; discount_percent: number; created_at: string; prop_firms: { name: string } | null }) => (
              <div
                key={discount.id}
                className="flex items-center justify-between py-3 border-b border-white/10 last:border-0"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <code className="text-primary-500">{discount.code}</code>
                    <span className="px-2 py-0.5 text-xs bg-green-500/20 text-green-400 rounded">
                      {discount.discount_percent}% OFF
                    </span>
                  </div>
                  <span className="text-sm text-gray-400">
                    {discount.prop_firms?.name}
                  </span>
                </div>
                <span className="text-sm text-gray-400">
                  {new Date(discount.created_at).toLocaleDateString()}
                </span>
              </div>
            ))}
            {!recentDiscounts?.length && (
              <p className="text-gray-400 text-sm">No discounts added yet.</p>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
