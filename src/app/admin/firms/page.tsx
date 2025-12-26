'use client';

import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { Button, GlassCard, Input } from '@/components/ui';
import { createBrowserClient } from '@/lib/supabase/client';
import type { PropFirm, PropFirmInsert, PropFirmUpdate } from '@/lib/supabase/types';

export default function AdminFirmsPage() {
  const [firms, setFirms] = useState<PropFirm[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingFirm, setEditingFirm] = useState<PropFirm | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const supabase = createBrowserClient();

  const [formData, setFormData] = useState<PropFirmInsert>({
    name: '',
    description: '',
    profit_split: 80,
    max_funding: 100000,
    platforms: [],
    logo_url: '',
    rating: 4.5,
    payout_speed: '24 hours',
    website_url: '',
    is_active: true,
  });

  const [platformInput, setPlatformInput] = useState('');

  useEffect(() => {
    fetchFirms();
  }, []);

  const fetchFirms = async () => {
    const { data, error } = await supabase
      .from('prop_firms')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setFirms(data);
    }
    setLoading(false);
  };

  const openCreateModal = () => {
    setEditingFirm(null);
    setFormData({
      name: '',
      description: '',
      profit_split: 80,
      max_funding: 100000,
      platforms: [],
      logo_url: '',
      rating: 4.5,
      payout_speed: '24 hours',
      website_url: '',
      is_active: true,
    });
    setShowModal(true);
  };

  const openEditModal = (firm: PropFirm) => {
    setEditingFirm(firm);
    setFormData({
      name: firm.name,
      description: firm.description || '',
      profit_split: firm.profit_split || 80,
      max_funding: firm.max_funding || 100000,
      platforms: firm.platforms || [],
      logo_url: firm.logo_url || '',
      rating: firm.rating || 4.5,
      payout_speed: firm.payout_speed || '24 hours',
      website_url: firm.website_url || '',
      is_active: firm.is_active,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingFirm) {
      const { error } = await supabase
        .from('prop_firms')
        .update(formData as PropFirmUpdate)
        .eq('id', editingFirm.id);

      if (!error) {
        fetchFirms();
        setShowModal(false);
      }
    } else {
      const { error } = await supabase.from('prop_firms').insert(formData);

      if (!error) {
        fetchFirms();
        setShowModal(false);
      }
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('prop_firms').delete().eq('id', id);

    if (!error) {
      fetchFirms();
      setDeleteConfirm(null);
    }
  };

  const toggleActive = async (firm: PropFirm) => {
    const { error } = await supabase
      .from('prop_firms')
      .update({ is_active: !firm.is_active })
      .eq('id', firm.id);

    if (!error) {
      fetchFirms();
    }
  };

  const addPlatform = () => {
    if (platformInput.trim() && !formData.platforms?.includes(platformInput.trim())) {
      setFormData({
        ...formData,
        platforms: [...(formData.platforms || []), platformInput.trim()],
      });
      setPlatformInput('');
    }
  };

  const removePlatform = (platform: string) => {
    setFormData({
      ...formData,
      platforms: formData.platforms?.filter((p) => p !== platform) || [],
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Prop Firms</h1>
          <p className="text-gray-400">Manage prop trading firms in the directory.</p>
        </div>
        <Button onClick={openCreateModal} icon={<Plus className="w-5 h-5" />}>
          Add Firm
        </Button>
      </div>

      {/* Firms Table */}
      <GlassCard className="overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Firm</th>
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Profit Split</th>
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Max Funding</th>
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Rating</th>
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Status</th>
              <th className="text-right p-4 text-sm font-semibold text-primary-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : firms.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-400">
                  No firms found. Add your first firm to get started.
                </td>
              </tr>
            ) : (
              firms.map((firm) => (
                <tr key={firm.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-accent flex items-center justify-center font-bold">
                        {firm.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold">{firm.name}</div>
                        <div className="text-sm text-gray-400">
                          {firm.platforms?.slice(0, 2).join(', ')}
                          {(firm.platforms?.length || 0) > 2 && '...'}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-primary-500 font-semibold">{firm.profit_split}%</td>
                  <td className="p-4">
                    ${firm.max_funding ? (firm.max_funding >= 1000000 ? `${(Number(firm.max_funding) / 1000000).toFixed(1)}M` : `${(Number(firm.max_funding) / 1000).toFixed(0)}K`) : 'N/A'}
                  </td>
                  <td className="p-4">{firm.rating?.toFixed(1) || 'N/A'}</td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleActive(firm)}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        firm.is_active
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {firm.is_active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(firm)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      {deleteConfirm === firm.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleDelete(firm.id)}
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
                          onClick={() => setDeleteConfirm(firm.id)}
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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <GlassCard className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto m-4 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">
                {editingFirm ? 'Edit Firm' : 'Add New Firm'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  label="Website URL"
                  type="url"
                  value={formData.website_url || ''}
                  onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                />
                <Input
                  label="Profit Split (%)"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.profit_split || ''}
                  onChange={(e) => setFormData({ ...formData, profit_split: Number(e.target.value) })}
                />
                <Input
                  label="Max Funding ($)"
                  type="number"
                  value={formData.max_funding || ''}
                  onChange={(e) => setFormData({ ...formData, max_funding: Number(e.target.value) })}
                />
                <Input
                  label="Rating (0-5)"
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  value={formData.rating || ''}
                  onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                />
                <Input
                  label="Payout Speed"
                  value={formData.payout_speed || ''}
                  onChange={(e) => setFormData({ ...formData, payout_speed: e.target.value })}
                  placeholder="e.g., 24 hours"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  className="glass-input min-h-[100px]"
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Platforms
                </label>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={platformInput}
                    onChange={(e) => setPlatformInput(e.target.value)}
                    placeholder="Add platform (e.g., MT5)"
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addPlatform())}
                  />
                  <Button type="button" variant="glass" onClick={addPlatform}>
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.platforms?.map((platform) => (
                    <span
                      key={platform}
                      className="px-3 py-1 bg-white/10 rounded-full text-sm flex items-center gap-2"
                    >
                      {platform}
                      <button type="button" onClick={() => removePlatform(platform)}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <Input
                label="Logo URL"
                type="url"
                value={formData.logo_url || ''}
                onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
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
                  {editingFirm ? 'Update Firm' : 'Create Firm'}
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
