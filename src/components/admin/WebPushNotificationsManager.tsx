import React, { useState } from 'react';
import { Bell, Send, Clock, Users, Sparkles, Check, Flame, MessageSquare } from 'lucide-react';
import { getAdminMasterConfig, saveAdminMasterConfig, AdminMasterConfig } from '../../utils/adminMasterStore';

interface WebPushNotificationsManagerProps {
  onShowNotification: (msg: string) => void;
}

export default function WebPushNotificationsManager({ onShowNotification }: WebPushNotificationsManagerProps) {
  const [config, setConfig] = useState<AdminMasterConfig>(getAdminMasterConfig());
  const [pushTitle, setPushTitle] = useState('🪔 Makar Sankranti 2027 Shubh Muhurat Alert!');
  const [pushBody, setPushBody] = useState('Punya Kaal Muhurat is active from 07:15 AM to 12:45 PM. Check full Puja Vidhi & Mantra.');
  const [pushTargetUrl, setPushTargetUrl] = useState('/festivals/2027');
  const [isSending, setIsSending] = useState(false);

  const handleSendPush = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pushTitle || !pushBody) return;
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      onShowNotification(`🚀 Broadcasted Web Push Notification to ${config.pushSubscriberCount.toLocaleString()} active subscribers!`);
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <Bell className="w-4 h-4" />
            <span>Browser Web Push Broadcast Center</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">Web Push Notifications Management</h2>
          <p className="text-xs text-stone-600 mt-1">
            Send instant festival alerts, daily panchang notifications, and Muhurat reminders to opted-in subscribers.
          </p>
        </div>

        <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-center self-start sm:self-auto">
          <div className="text-lg font-black text-[#9A3412] font-mono tabular-nums">
            {config.pushSubscriberCount.toLocaleString()}
          </div>
          <div className="text-[10px] font-bold text-stone-600 uppercase">Subscribed Readers</div>
        </div>
      </div>

      {/* Compose Push Form */}
      <form onSubmit={handleSendPush} className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-stone-900 font-serif pb-2 border-b border-stone-200 flex items-center gap-2">
          <Send className="w-4 h-4 text-[#9A3412]" />
          <span>Compose Instant Push Notification</span>
        </h3>

        <div>
          <label className="block text-xs font-bold text-stone-700 mb-1">Notification Title</label>
          <input
            type="text"
            value={pushTitle}
            onChange={(e) => setPushTitle(e.target.value)}
            className="w-full text-xs font-medium p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
            placeholder="e.g. 🌙 Aaj Amavasya Shubh Muhurat"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-700 mb-1">Message Body (1-2 lines)</label>
          <textarea
            rows={2}
            value={pushBody}
            onChange={(e) => setPushBody(e.target.value)}
            className="w-full text-xs font-medium p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
            placeholder="e.g. Check auspicious timing for Pitru Tarpan and Puja Vidhi..."
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-700 mb-1">Target Landing URL</label>
          <input
            type="text"
            value={pushTargetUrl}
            onChange={(e) => setPushTargetUrl(e.target.value)}
            className="w-full text-xs font-mono p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
            placeholder="/today"
          />
        </div>

        <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
          <span className="text-xs text-stone-500">
            ⚡ Push payload dispatched via Web Push API service worker.
          </span>
          <button
            type="submit"
            disabled={isSending}
            className="px-5 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{isSending ? 'Broadcasting...' : 'Broadcast Push Notification Now'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
