'use client';

import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { Button, GlassCard, Input } from '@/components/ui';
import { createBrowserClient } from '@/lib/supabase/client';
import type { DiscountCode, DiscountCodeInsert, PropFirm } from '@/lib/supabase/types';

export default function AdminDiscountsPage() {
  const [discounts, setDiscounts] = useState<(DiscountCode & { prop_firms: PropFirm })[]>([]);
  const [firms, setFirms] = useState<PropFirm[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState<DiscountCode | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const supabase = createBrowserClient();

  const [formData, setFormData] = useState<DiscountCodeInsert>({
    firm_id: '',
    code: '',
    discount_percent: 20,
    expiration_date: '',
    description: '',
    usage_limit: 1000,
    is_active: true,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [discountsRes, firmsRes] = await Promise.all([
      supabase
        .from('discount_codes')
        .select('*, prop_firms(*)')
        .order('created_at', { ascending: false }),
      supabase.from('prop_firms').select('*').eq('is_active', true),
    ]);

    if (!discountsRes.error && discountsRes.data) {
      setDiscounts(discountsRes.data as (DiscountCode & { prop_firms: PropFirm })[]);
    }
    if (!firmsRes.error && firmsRes.data) {
      setFirms(firmsRes.data);
    }
    setLoading(false);
  };

  const openCreateModal = () => {
    setEditingDiscount(null);
    setFormData({
      firm_id: firms[0]?.id || '',
      code: '',
      discount_percent: 20,
      expiration_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      description: '',
      usage_limit: 1000,
      is_active: true,
    });
    setShowModal(true);
  };

  const openEditModal = (discount: DiscountCode) => {
    setEditingDiscount(discount);
    setFormData({
      firm_id: discount.firm_id,
      code: discount.code,
      discount_percent: discount.discount_percent,
      expiration_date: discount.expiration_date?.split('T')[0] || '',
      description: discount.description || '',
      usage_limit: discount.usage_limit || 1000,
      is_active: discount.is_active,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const submitData = {
      ...formData,
      expiration_date: formData.expiration_date
        ? new Date(formData.expiration_date).toISOString()
        : null,
    };

    if (editingDiscount) {
      const { error } = await supabase
        .from('discount_codes')
        .update(submitData)
        .eq('id', editingDiscount.id);

      if (!error) {
        fetchData();
        setShowModal(false);
      }
    } else {
      const { error } = await supabase.from('discount_codes').insert(submitData);

      if (!error) {
        fetchData();
        setShowModal(false);
      }
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('discount_codes').delete().eq('id', id);

    if (!error) {
      fetchData();
      setDeleteConfirm(null);
    }
  };

  const toggleActive = async (discount: DiscountCode) => {
    const { error } = await supabase
      .from('discount_codes')
      .update({ is_active: !discount.is_active })
      .eq('id', discount.id);

    if (!error) {
      fetchData();
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'No expiration';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Discount Codes</h1>
          <p className="text-gray-400">Manage discount codes for prop firms.</p>
        </div>
        <Button onClick={openCreateModal} icon={<Plus className="w-5 h-5" />}>
          Add Discount
        </Button>
      </div>

      <GlassCard className="overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Code</th>
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Firm</th>
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Discount</th>
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Expires</th>
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Usage</th>
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Status</th>
              <th className="text-right p-4 text-sm font-semibold text-primary-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : discounts.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-gray-400">
                  No discounts found. Add your first discount code to get started.
                </td>
              </tr>
            ) : (
              discounts.map((discount) => (
                <tr key={discount.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-4">
                    <code className="text-primary-500 font-mono">{discount.code}</code>
                  </td>
                  <td className="p-4">{discount.prop_firms?.name || 'Unknown'}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-sm">
                      {discount.discount_percent}% OFF
                    </span>
                  </td>
                  <td className="p-4 text-gray-400">{formatDate(discount.expiration_date)}</td>
                  <td className="p-4">
                    {discount.usage_count} / {discount.usage_limit || '∞'}
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleActive(discount)}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        discount.is_active
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {discount.is_active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(discount)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      {deleteConfirm === discount.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleDelete(discount.id)}
                            className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-red-400"
                            title="Confirm delete"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(null)}
                            className="p-2 hover:bg-white/10 rounded-lg"
                            title="Cancel"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirm(discount.id)}
                          className="p-2 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </GlassCard>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <GlassCard className="relative w-full max-w-lg m-4 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">
                {editingDiscount ? 'Edit Discount' : 'Add New Discount'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Prop Firm
                </label>
                <select
                  className="glass-input"
                  value={formData.firm_id}
                  onChange={(e) => setFormData({ ...formData, firm_id: e.target.value })}
                  required
                >
                  <option value="">Select a firm</option>
                  {firms.map((firm) => (
                    <option key={firm.id} value={firm.id}>
                      {firm.name}
                    </option>
                  ))}
                </select>
              </div>

              <Input
                label="Code"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                placeholder="SAVE20"
                required
              />

              <Input
                label="Discount Percent"
                type="number"
                min="0"
                max="100"
                value={formData.discount_percent}
                onChange={(e) =>
                  setFormData({ ...formData, discount_percent: Number(e.target.value) })
                }
                required
              />

              <Input
                label="Expiration Date"
                type="date"
                value={formData.expiration_date || ''}
                onChange={(e) => setFormData({ ...formData, expiration_date: e.target.value })}
              />

              <Input
                label="Description"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Limited time offer"
              />

              <Input
                label="Usage Limit"
                type="number"
                min="1"
                value={formData.usage_limit || ''}
                onChange={(e) => setFormData({ ...formData, usage_limit: Number(e.target.value) })}
              />

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-4 h-4"
                />
                <label htmlFor="is_active" className="text-sm">
                  Active (visible to public)
                </label>
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="submit" className="flex-1">
                  {editingDiscount ? 'Update Discount' : 'Create Discount'}
                </Button>
                <Button type="button" variant="glass" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
