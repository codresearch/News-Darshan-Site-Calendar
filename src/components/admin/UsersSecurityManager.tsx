import React, { useState } from 'react';
import { Shield, Lock, KeyRound, UserCheck, Plus, Trash2, ShieldCheck, Activity, Check, Clock } from 'lucide-react';
import { getAdminMasterConfig, saveAdminMasterConfig, AdminMasterConfig } from '../../utils/adminMasterStore';

interface UsersSecurityManagerProps {
  onShowNotification: (msg: string) => void;
}

export default function UsersSecurityManager({ onShowNotification }: UsersSecurityManagerProps) {
  const [config, setConfig] = useState<AdminMasterConfig>(getAdminMasterConfig());
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<'Super Admin' | 'Editor' | 'SEO Manager' | 'Content Manager'>('Editor');

  const handleToggle2FA = () => {
    const updated = saveAdminMasterConfig({ require2FA: !config.require2FA });
    setConfig(updated);
    onShowNotification(`🔐 Two-Factor Authentication (2FA) is now ${updated.require2FA ? 'ENFORCED' : 'OPTIONAL'}`);
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;
    const user = {
      id: `usr_${Date.now()}`,
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      lastLogin: 'Never',
      status: 'Active' as const
    };
    const updatedUsers = [...config.adminUsers, user];
    const updated = saveAdminMasterConfig({ adminUsers: updatedUsers });
    setConfig(updated);
    setShowAddUserModal(false);
    setNewUserName('');
    setNewUserEmail('');
    onShowNotification(`✅ Added administrator account: ${user.name} (${user.role})`);
  };

  const handleDeleteUser = (id: string, name: string) => {
    if (config.adminUsers.length <= 1) {
      alert('Cannot delete the last remaining Super Administrator.');
      return;
    }
    if (window.confirm(`Are you sure you want to remove user ${name}?`)) {
      const updatedUsers = config.adminUsers.filter((u) => u.id !== id);
      const updated = saveAdminMasterConfig({ adminUsers: updatedUsers });
      setConfig(updated);
      onShowNotification(`🗑️ Removed admin user: ${name}`);
    }
  };

  const activityLogs = [
    { action: 'Master Live Sync Dispatched', user: 'Super Administrator', time: '10 mins ago', ip: '152.58.12.94' },
    { action: 'Bing IndexNow URL Batch Submitted (78 URLs)', user: 'SEO Manager', time: '1 hour ago', ip: '49.36.88.21' },
    { action: 'Updated Ekadashi 2027 Timetable & Parana Hours', user: 'Vedic Content Lead', time: '3 hours ago', ip: '115.110.24.12' },
    { action: 'Modified Homepage Section Ordering', user: 'Super Administrator', time: 'Yesterday, 11:20 PM', ip: '152.58.12.94' },
    { action: 'Security Login Successful (2FA Verified)', user: 'Super Administrator', time: 'Yesterday, 09:14 PM', ip: '152.58.12.94' }
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Role-Based Access Control &amp; Audit Logs</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">Users, Roles &amp; Admin Security</h2>
          <p className="text-xs text-stone-600 mt-1">
            Manage authorized staff (Super Admin, Editor, SEO Manager, Content Manager), 2FA enforcement, and access audits.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddUserModal(true)}
          className="px-5 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Admin User</span>
        </button>
      </div>

      {/* Security Policies Box */}
      <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200">
          Global Security &amp; Session Policies
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-stone-900">Enforce Two-Factor Authentication (2FA)</div>
              <div className="text-[11px] text-stone-500">Require OTP code for all admin logins</div>
            </div>
            <button
              type="button"
              onClick={handleToggle2FA}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                config.require2FA ? 'bg-emerald-600 text-white' : 'bg-stone-300 text-stone-700'
              }`}
            >
              {config.require2FA ? 'Enforced' : 'Optional'}
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-stone-900">Admin Session Auto-Timeout</div>
              <div className="text-[11px] text-stone-500">Auto logout inactive sessions after timeout</div>
            </div>
            <span className="text-xs font-bold font-mono text-[#9A3412] bg-white px-2.5 py-1 rounded-lg border border-stone-300">
              60 Minutes
            </span>
          </div>
        </div>
      </div>

      {/* Authorized Admin Users Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-stone-200">
          <h3 className="text-base font-bold text-stone-900 font-serif">Authorized Staff &amp; Role Hierarchy</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-stone-100 text-stone-700 font-bold border-b border-stone-200">
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Role &amp; Permissions</th>
                <th className="py-3 px-4">Last Login</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {config.adminUsers.map((user) => (
                <tr key={user.id} className="hover:bg-amber-50/40 transition-colors">
                  <td className="py-3 px-4 font-bold text-stone-900 font-serif">{user.name}</td>
                  <td className="py-3 px-4 font-mono text-stone-600">{user.email}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        user.role === 'Super Admin'
                          ? 'bg-rose-100 text-rose-800'
                          : user.role === 'SEO Manager'
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-stone-500">{user.lastLogin}</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-[10px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleDeleteUser(user.id, user.name)}
                      className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors cursor-pointer"
                      title="Delete User"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity Logs */}
      <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200 flex items-center gap-2">
          <Activity className="w-4 h-4 text-indigo-600" />
          <span>Security Audit &amp; Activity Log</span>
        </h3>

        <div className="space-y-2">
          {activityLogs.map((log, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-stone-50 border border-stone-200/80 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-stone-900">{log.action}</div>
                <div className="text-[11px] text-stone-500">
                  By <strong className="text-stone-700">{log.user}</strong> (IP: {log.ip})
                </div>
              </div>
              <span className="text-[11px] font-mono text-stone-400">{log.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-stone-300 shadow-2xl space-y-4 animate-in fade-in">
            <h3 className="text-lg font-bold text-stone-900 font-serif">Add New Admin User</h3>

            <form onSubmit={handleAddUser} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="e.g. rahul@newsdarshan.in"
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Role &amp; Permissions</label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value as any)}
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300 bg-white"
                >
                  <option value="Editor">Editor (Content &amp; Festivals)</option>
                  <option value="SEO Manager">SEO Manager (Sitemaps &amp; Indexing)</option>
                  <option value="Content Manager">Content Manager (Articles &amp; Vrats)</option>
                  <option value="Super Admin">Super Admin (Full Master Control)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs rounded-xl cursor-pointer shadow-xs"
                >
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
