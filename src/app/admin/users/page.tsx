'use client';

import { useState, useEffect } from 'react';
import { Trash2, Shield, ShieldOff, X, Check } from 'lucide-react';
import { GlassCard } from '@/components/ui';
import { createBrowserClient } from '@/lib/supabase/client';
import type { UserProfile } from '@/lib/supabase/types';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const supabase = createBrowserClient();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setUsers(data);
    }
    setLoading(false);
  };

  const toggleAdmin = async (user: UserProfile) => {
    const { error } = await supabase
      .from('user_profiles')
      .update({ is_admin: !user.is_admin })
      .eq('id', user.id);

    if (!error) {
      fetchUsers();
    }
  };

  const handleDelete = async (id: string) => {
    // Note: This will fail if the user has auth.users record
    // In production, you would need a server-side function to delete the auth user
    const { error } = await supabase.from('user_profiles').delete().eq('id', id);

    if (!error) {
      fetchUsers();
      setDeleteConfirm(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2">Users</h1>
        <p className="text-gray-400">Manage user accounts and admin access.</p>
      </div>

      <GlassCard className="overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Email</th>
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Role</th>
              <th className="text-left p-4 text-sm font-semibold text-primary-500">Joined</th>
              <th className="text-right p-4 text-sm font-semibold text-primary-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="p-8 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-8 text-center text-gray-400">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-accent flex items-center justify-center font-bold">
                        {user.email.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-medium">{user.email}</div>
                        <div className="text-xs text-gray-400">{user.id.slice(0, 8)}...</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.is_admin
                          ? 'bg-purple-500/20 text-purple-400'
                          : 'bg-gray-500/20 text-gray-400'
                      }`}
                    >
                      {user.is_admin ? 'Admin' : 'User'}
                    </span>
                  </td>
                  <td className="p-4 text-gray-400">{formatDate(user.created_at)}</td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => toggleAdmin(user)}
                        className={`p-2 rounded-lg transition-colors ${
                          user.is_admin
                            ? 'hover:bg-orange-500/10 hover:text-orange-400'
                            : 'hover:bg-purple-500/10 hover:text-purple-400'
                        }`}
                        title={user.is_admin ? 'Remove admin' : 'Make admin'}
                      >
                        {user.is_admin ? (
                          <ShieldOff className="w-4 h-4" />
                        ) : (
                          <Shield className="w-4 h-4" />
                        )}
                      </button>
                      {deleteConfirm === user.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleDelete(user.id)}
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
                          onClick={() => setDeleteConfirm(user.id)}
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

      <div className="mt-6 p-4 glass-card">
        <h3 className="font-semibold mb-2">User Statistics</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">{users.length}</div>
            <div className="text-sm text-gray-400">Total Users</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-400">
              {users.filter((u) => u.is_admin).length}
            </div>
            <div className="text-sm text-gray-400">Admins</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-400">
              {users.filter((u) => !u.is_admin).length}
            </div>
            <div className="text-sm text-gray-400">Regular Users</div>
          </div>
        </div>
      </div>
    </div>
  );
}
