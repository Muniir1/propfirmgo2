'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronUp,
  ChevronDown,
  Star,
  ExternalLink,
  Filter,
} from 'lucide-react';
import { Button } from '@/components/ui';
import type { PropFirmWithDiscounts } from '@/lib/supabase/types';

interface ComparisonTableProps {
  firms: PropFirmWithDiscounts[];
}

type SortField =
  | 'name'
  | 'profit_split'
  | 'max_funding'
  | 'rating'
  | 'discount';
type SortDirection = 'asc' | 'desc';

interface FilterState {
  minProfitSplit: number;
  minFunding: number;
  platforms: string[];
}

export function ComparisonTable({ firms }: ComparisonTableProps) {
  const [sortField, setSortField] = useState<SortField>('rating');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    minProfitSplit: 0,
    minFunding: 0,
    platforms: [],
  });

  const allPlatforms = useMemo(() => {
    const platforms = new Set<string>();
    firms.forEach((firm) => {
      firm.platforms?.forEach((p) => platforms.add(p));
    });
    return Array.from(platforms).sort();
  }, [firms]);

  const getMaxDiscount = (firm: PropFirmWithDiscounts) => {
    if (!firm.discount_codes || firm.discount_codes.length === 0) return 0;
    return Math.max(...firm.discount_codes.map((dc) => dc.discount_percent));
  };

  const sortedAndFilteredFirms = useMemo(() => {
    let result = [...firms];

    // Apply filters
    result = result.filter((firm) => {
      if (
        filters.minProfitSplit > 0 &&
        (firm.profit_split ?? 0) < filters.minProfitSplit
      ) {
        return false;
      }
      if (
        filters.minFunding > 0 &&
        (firm.max_funding ?? 0) < filters.minFunding
      ) {
        return false;
      }
      if (filters.platforms.length > 0) {
        const firmPlatforms = firm.platforms ?? [];
        if (!filters.platforms.some((p) => firmPlatforms.includes(p))) {
          return false;
        }
      }
      return true;
    });

    // Sort
    result.sort((a, b) => {
      let aVal: number | string;
      let bVal: number | string;

      switch (sortField) {
        case 'name':
          aVal = a.name;
          bVal = b.name;
          break;
        case 'profit_split':
          aVal = a.profit_split ?? 0;
          bVal = b.profit_split ?? 0;
          break;
        case 'max_funding':
          aVal = a.max_funding ?? 0;
          bVal = b.max_funding ?? 0;
          break;
        case 'rating':
          aVal = a.rating ?? 0;
          bVal = b.rating ?? 0;
          break;
        case 'discount':
          aVal = getMaxDiscount(a);
          bVal = getMaxDiscount(b);
          break;
        default:
          return 0;
      }

      if (typeof aVal === 'string') {
        return sortDirection === 'asc'
          ? aVal.localeCompare(bVal as string)
          : (bVal as string).localeCompare(aVal);
      }

      return sortDirection === 'asc'
        ? (aVal as number) - (bVal as number)
        : (bVal as number) - (aVal as number);
    });

    return result;
  }, [firms, sortField, sortDirection, filters]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const formatFunding = (amount: number | null) => {
    if (!amount) return 'N/A';
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
    return `$${amount}`;
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    );
  };

  return (
    <section id="compare" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Compare <span className="gradient-text">Top Firms</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Find the perfect prop firm for your trading style. Compare profit
            splits, funding amounts, platforms, and exclusive discounts.
          </p>
        </motion.div>

        {/* Filter Toggle */}
        <div className="flex justify-end mb-6">
          <Button
            variant="glass"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            icon={<Filter className="w-4 h-4" />}
          >
            Filters
          </Button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-card p-6 mb-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Min Profit Split: {filters.minProfitSplit}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={filters.minProfitSplit}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      minProfitSplit: Number(e.target.value),
                    }))
                  }
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Min Funding: {formatFunding(filters.minFunding)}
                </label>
                <input
                  type="range"
                  min="0"
                  max="4000000"
                  step="100000"
                  value={filters.minFunding}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      minFunding: Number(e.target.value),
                    }))
                  }
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Platforms
                </label>
                <div className="flex flex-wrap gap-2">
                  {allPlatforms.map((platform) => (
                    <button
                      key={platform}
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          platforms: prev.platforms.includes(platform)
                            ? prev.platforms.filter((p) => p !== platform)
                            : [...prev.platforms, platform],
                        }))
                      }
                      className={`px-3 py-1 text-sm rounded-full transition-colors ${
                        filters.platforms.includes(platform)
                          ? 'bg-primary-500 text-white'
                          : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-x-auto"
        >
          <table className="glass-table w-full min-w-[800px]">
            <thead>
              <tr>
                <th
                  className="cursor-pointer hover:text-white"
                  onClick={() => handleSort('name')}
                >
                  <div className="flex items-center gap-2">
                    Firm
                    <SortIcon field="name" />
                  </div>
                </th>
                <th
                  className="cursor-pointer hover:text-white"
                  onClick={() => handleSort('profit_split')}
                >
                  <div className="flex items-center gap-2">
                    Profit Split
                    <SortIcon field="profit_split" />
                  </div>
                </th>
                <th
                  className="cursor-pointer hover:text-white"
                  onClick={() => handleSort('max_funding')}
                >
                  <div className="flex items-center gap-2">
                    Max Funding
                    <SortIcon field="max_funding" />
                  </div>
                </th>
                <th>Platforms</th>
                <th
                  className="cursor-pointer hover:text-white"
                  onClick={() => handleSort('rating')}
                >
                  <div className="flex items-center gap-2">
                    Rating
                    <SortIcon field="rating" />
                  </div>
                </th>
                <th
                  className="cursor-pointer hover:text-white"
                  onClick={() => handleSort('discount')}
                >
                  <div className="flex items-center gap-2">
                    Best Discount
                    <SortIcon field="discount" />
                  </div>
                </th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {sortedAndFilteredFirms.map((firm, index) => {
                const maxDiscount = getMaxDiscount(firm);
                return (
                  <motion.tr
                    key={firm.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-accent flex items-center justify-center text-sm font-bold">
                          {firm.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold">{firm.name}</div>
                          <div className="text-xs text-gray-400">
                            {firm.payout_speed || 'Standard payout'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="text-primary-500 font-semibold">
                        {firm.profit_split ?? 'N/A'}%
                      </span>
                    </td>
                    <td>{formatFunding(firm.max_funding)}</td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {firm.platforms?.slice(0, 3).map((platform) => (
                          <span
                            key={platform}
                            className="px-2 py-0.5 text-xs bg-white/10 rounded"
                          >
                            {platform}
                          </span>
                        ))}
                        {(firm.platforms?.length ?? 0) > 3 && (
                          <span className="px-2 py-0.5 text-xs text-gray-400">
                            +{(firm.platforms?.length ?? 0) - 3}
                          </span>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span>{firm.rating?.toFixed(1) ?? 'N/A'}</span>
                      </div>
                    </td>
                    <td>
                      {maxDiscount > 0 ? (
                        <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
                          {maxDiscount}% OFF
                        </span>
                      ) : (
                        <span className="text-gray-400">No discount</span>
                      )}
                    </td>
                    <td>
                      {firm.website_url && (
                        <a
                          href={firm.website_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="glass" size="sm">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </a>
                      )}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>

          {sortedAndFilteredFirms.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              No firms match your filters. Try adjusting your criteria.
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
