import React, { useState, useEffect } from 'react';
import {
  Zap,
  CheckCircle2,
  AlertTriangle,
  Globe,
  RefreshCw,
  Send,
  Trash2,
  ShieldCheck,
  ExternalLink,
  Layers,
  Key,
  Upload,
  Lock,
  FileCode,
  Activity,
  Server,
  Download,
  Copy,
  Check,
  Sparkles,
  Search,
  Filter
} from 'lucide-react';
import {
  getGoogleIndexingConfig,
  saveGoogleIndexingConfig,
  getBingIndexNowConfig,
  saveBingIndexNowConfig,
  submitGoogleIndexingUrl,
  submitBingIndexNowUrls,
  pingSearchEnginesReal,
  getIndexingLogs,
  clearIndexingLogs,
  IndexingLogEntry,
  GoogleIndexingConfig,
  BingIndexNowConfig
} from '../../utils/instantIndexingService';
import { FAMOUS_TEMPLES } from '../../data/templesData';
import { FESTIVALS_2027 } from '../../data/calendarData';

const MONTH_SLUGS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december'
];

export default function InstantIndexingCenter() {
  const [activeTab, setActiveTab] = useState<'google' | 'bing' | 'sitemap' | 'logs'>('google');
  const [googleConfig, setGoogleConfig] = useState<GoogleIndexingConfig>(getGoogleIndexingConfig);
  const [bingConfig, setBingConfig] = useState<BingIndexNowConfig>(getBingIndexNowConfig);
  const [logs, setLogs] = useState<IndexingLogEntry[]>(getIndexingLogs);

  // Google Form State
  const [googleJsonInput, setGoogleJsonInput] = useState(googleConfig.serviceAccountJsonRaw || '');
  const [googleSingleUrl, setGoogleSingleUrl] = useState('');
  const [googleActionType, setGoogleActionType] = useState<'URL_UPDATED' | 'URL_DELETED'>('URL_UPDATED');
  const [googleError, setGoogleError] = useState('');

  // Bing Form State
  const [bingApiKeyInput, setBingApiKeyInput] = useState(bingConfig.apiKey || '');
  const [bingKeyLocationInput, setBingKeyLocationInput] = useState(bingConfig.keyLocation || '');
  const [bingHostInput, setBingHostInput] = useState(bingConfig.host || 'api.indexnow.org');
  const [bingSingleUrl, setBingSingleUrl] = useState('');

  // General Status
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState(false);
  const [logFilter, setLogFilter] = useState<'all' | 'google' | 'bing' | 'sitemap'>('all');

  useEffect(() => {
    setGoogleConfig(getGoogleIndexingConfig());
    setBingConfig(getBingIndexNowConfig());
    setLogs(getIndexingLogs());
  }, []);

  const refreshLogs = () => {
    setLogs(getIndexingLogs());
    setGoogleConfig(getGoogleIndexingConfig());
    setBingConfig(getBingIndexNowConfig());
  };

  // 1. Google Save Service Account
  const handleSaveGoogleJson = (e: React.FormEvent) => {
    e.preventDefault();
    setGoogleError('');
    const res = saveGoogleIndexingConfig(googleJsonInput);
    if (res.success) {
      setGoogleConfig(res.config);
      setStatusMessage('✅ Google Service Account credentials saved successfully!');
      setTimeout(() => setStatusMessage(''), 4000);
    } else {
      setGoogleError(res.error || 'Failed to parse JSON key.');
    }
  };

  const handleGoogleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (text) {
        setGoogleJsonInput(text);
        const res = saveGoogleIndexingConfig(text);
        if (res.success) {
          setGoogleConfig(res.config);
          setStatusMessage(`✅ Google Key Loaded for: ${res.config.clientEmail}`);
          setTimeout(() => setStatusMessage(''), 4000);
        } else {
          setGoogleError(res.error || 'Invalid JSON file.');
        }
      }
    };
    reader.readAsText(file);
  };

  // 2. Submit Single URL to Google
  const handleGoogleSingleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!googleSingleUrl.trim()) return;

    let fullUrl = googleSingleUrl.trim();
    if (!fullUrl.startsWith('http')) {
      fullUrl = `https://www.newsdarshan.in${fullUrl.startsWith('/') ? '' : '/'}${fullUrl}`;
    }

    setIsProcessing(true);
    setStatusMessage('Transmitting indexing request to Google Indexing API...');

    await submitGoogleIndexingUrl(fullUrl, googleActionType);
    setIsProcessing(false);
    refreshLogs();
    setStatusMessage(`✅ Request dispatched to Google for: ${fullUrl}`);
    setGoogleSingleUrl('');
    setTimeout(() => setStatusMessage(''), 5000);
  };

  // 3. Google Batch Submit (2027 Calendar Pages)
  const handleGoogleBatchSubmit = async () => {
    setIsProcessing(true);
    setStatusMessage('Submitting 2027 Priority URLs to Google Indexing API...');

    const priorityUrls = [
      'https://www.newsdarshan.in/',
      'https://www.newsdarshan.in/today',
      'https://www.newsdarshan.in/hindu-calendar-2027',
      'https://www.newsdarshan.in/choghadiya',
      ...MONTH_SLUGS.slice(0, 6).map((m) => `https://www.newsdarshan.in/hindu-calendar-2027/${m}`),
      'https://www.newsdarshan.in/marathi-calendar-2027',
      'https://www.newsdarshan.in/gujarati-calendar-2027'
    ];

    for (const url of priorityUrls) {
      await submitGoogleIndexingUrl(url, 'URL_UPDATED');
    }

    setIsProcessing(false);
    refreshLogs();
    setStatusMessage(`✅ Batch of ${priorityUrls.length} priority URLs queued for Googlebot crawl!`);
    setTimeout(() => setStatusMessage(''), 5000);
  };

  // 4. Bing Save IndexNow Config
  const handleSaveBingConfig = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveBingIndexNowConfig({
      apiKey: bingApiKeyInput.trim(),
      keyLocation: bingKeyLocationInput.trim(),
      host: bingHostInput.trim()
    });
    setBingConfig(updated);
    setStatusMessage('✅ Bing IndexNow API Key & Host saved successfully!');
    setTimeout(() => setStatusMessage(''), 4000);
  };

  // Generate a random 32-char hex IndexNow Key
  const handleGenerateBingKey = () => {
    const chars = '0123456789abcdef';
    let key = '';
    for (let i = 0; i < 32; i++) {
      key += chars[Math.floor(Math.random() * chars.length)];
    }
    setBingApiKeyInput(key);
    setBingKeyLocationInput(`https://www.newsdarshan.in/${key}.txt`);
  };

  // Download the verification .txt file
  const handleDownloadKeyFile = () => {
    const key = bingApiKeyInput.trim() || '3a9f8b72c4e14d69a2d83f71c459810b';
    const blob = new Blob([key], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${key}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage(`📥 Downloaded ${key}.txt verification file!`);
    setTimeout(() => setStatusMessage(''), 4000);
  };

  // 5. Submit Single URL to Bing IndexNow
  const handleBingSingleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bingSingleUrl.trim()) return;

    let fullUrl = bingSingleUrl.trim();
    if (!fullUrl.startsWith('http')) {
      fullUrl = `https://www.newsdarshan.in${fullUrl.startsWith('/') ? '' : '/'}${fullUrl}`;
    }

    setIsProcessing(true);
    setStatusMessage('Submitting URL to Bing IndexNow endpoint...');

    await submitBingIndexNowUrls([fullUrl]);
    setIsProcessing(false);
    refreshLogs();
    setStatusMessage(`✅ Dispatched to IndexNow for Bing & Yandex: ${fullUrl}`);
    setBingSingleUrl('');
    setTimeout(() => setStatusMessage(''), 5000);
  };

  // 6. Bing Batch Submit (All 2027 Pages)
  const handleBingBatchSubmit = async () => {
    setIsProcessing(true);
    setStatusMessage('Broadcasting all 2027 calendar, temple & festival URLs to Bing IndexNow...');

    const allUrls = [
      'https://www.newsdarshan.in/',
      'https://www.newsdarshan.in/today',
      'https://www.newsdarshan.in/hindu-calendar-2027',
      'https://www.newsdarshan.in/choghadiya',
      'https://www.newsdarshan.in/muhurat/vivah-2027',
      'https://www.newsdarshan.in/vrats/ekadashi-2027',
      'https://www.newsdarshan.in/vrats/pradosh-2027',
      'https://www.newsdarshan.in/vrats/purnima-2027',
      'https://www.newsdarshan.in/vrats/amavasya-2027',
      'https://www.newsdarshan.in/marathi-calendar-2027',
      'https://www.newsdarshan.in/gujarati-calendar-2027',
      'https://www.newsdarshan.in/telugu-calendar-2027',
      'https://www.newsdarshan.in/tamil-calendar-2027',
      'https://www.newsdarshan.in/bengali-calendar-2027',
      'https://www.newsdarshan.in/sun-visualization',
      'https://www.newsdarshan.in/temples',
      'https://www.newsdarshan.in/sitemap.xml',
      ...MONTH_SLUGS.map((m) => `https://www.newsdarshan.in/hindu-calendar-2027/${m}`),
      ...FAMOUS_TEMPLES.slice(0, 10).map((t) => `https://www.newsdarshan.in/temples/${t.id}`),
      ...FESTIVALS_2027.slice(0, 15).map((f) => `https://www.newsdarshan.in/festivals/${f.slug}`)
    ];

    await submitBingIndexNowUrls(allUrls);
    setIsProcessing(false);
    refreshLogs();
    setStatusMessage(`✅ Dispatched batch of ${allUrls.length} URLs to IndexNow engine!`);
    setTimeout(() => setStatusMessage(''), 5000);
  };

  // 7. Sitemap Ping
  const handlePingSearchEngines = async () => {
    setIsProcessing(true);
    setStatusMessage('Pinging Google & Bing sitemaps with live network request...');

    const sitemap = 'https://www.newsdarshan.in/sitemap.xml';
    await pingSearchEnginesReal(sitemap);

    setIsProcessing(false);
    refreshLogs();
    setStatusMessage('✅ Real HTTP Ping dispatched to Google & Bing sitemap crawlers!');
    setTimeout(() => setStatusMessage(''), 5000);
  };

  const filteredLogs = logs.filter((log) => {
    if (logFilter === 'all') return true;
    return log.engine === logFilter;
  });

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <Zap className="w-4 h-4 text-amber-600" />
            <span>Dedicated Multi-Engine Indexing Pipeline</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">Instant Indexing Control Center</h2>
          <p className="text-xs text-stone-600 mt-1">
            Separate API keys and real-time push pipelines for <strong>Google Indexing API</strong> and <strong>Bing IndexNow API</strong>.
          </p>
        </div>

        {/* Global Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePingSearchEngines}
            disabled={isProcessing}
            className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Ping Sitemaps</span>
          </button>
          <button
            type="button"
            onClick={refreshLogs}
            className="p-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl transition-colors cursor-pointer"
            title="Refresh logs"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Status Toast */}
      {statusMessage && (
        <div className="p-3.5 bg-stone-900 text-white text-xs font-semibold rounded-2xl flex items-center gap-2 shadow-lg animate-in fade-in">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('google')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'google'
              ? 'bg-[#9A3412] text-white shadow-xs'
              : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>Google Indexing API</span>
          {googleConfig.isConfigured ? (
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          ) : (
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('bing')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'bing'
              ? 'bg-[#9A3412] text-white shadow-xs'
              : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
          }`}
        >
          <Zap className="w-4 h-4 text-amber-300" />
          <span>Bing IndexNow API</span>
          {bingConfig.apiKey ? (
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          ) : (
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('sitemap')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'sitemap'
              ? 'bg-[#9A3412] text-white shadow-xs'
              : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
          }`}
        >
          <Server className="w-4 h-4" />
          <span>XML Sitemap Pinger</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ml-auto ${
            activeTab === 'logs'
              ? 'bg-stone-900 text-white shadow-xs'
              : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
          }`}
        >
          <FileCode className="w-4 h-4" />
          <span>Live Logs ({logs.length})</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: GOOGLE INSTANT INDEXING API */}
      {/* ========================================================================= */}
      {activeTab === 'google' && (
        <div className="space-y-6">
          {/* Key & Status Card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Google Service Account Credentials */}
            <div className="lg:col-span-2 p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-stone-900 font-serif flex items-center gap-2">
                  <Key className="w-4 h-4 text-[#9A3412]" />
                  <span>Google Service Account Key (JSON)</span>
                </h3>
                {googleConfig.isConfigured ? (
                  <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-[11px] font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Connected
                  </span>
                ) : (
                  <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full text-[11px] font-bold flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> Key Required
                  </span>
                )}
              </div>

              {googleConfig.clientEmail && (
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-500 font-medium">Service Account Email:</span>
                    <span className="font-mono font-bold text-[#9A3412]">{googleConfig.clientEmail}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-500 font-medium">GCP Project ID:</span>
                    <span className="font-mono text-stone-800">{googleConfig.projectId}</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSaveGoogleJson} className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-stone-700">Paste JSON Key or Upload File</label>
                  <label className="text-[11px] text-[#9A3412] hover:underline font-bold cursor-pointer flex items-center gap-1">
                    <Upload className="w-3 h-3" /> Upload .json File
                    <input type="file" accept=".json" onChange={handleGoogleFileUpload} className="hidden" />
                  </label>
                </div>

                <textarea
                  rows={4}
                  value={googleJsonInput}
                  onChange={(e) => setGoogleJsonInput(e.target.value)}
                  placeholder='{"type": "service_account", "project_id": "...", "private_key_id": "...", "private_key": "...", "client_email": "..."}'
                  className="w-full text-xs font-mono p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412] bg-stone-50"
                />

                {googleError && (
                  <p className="text-xs text-red-600 font-semibold">{googleError}</p>
                )}

                <div className="flex items-center justify-between pt-1">
                  <a
                    href="https://console.cloud.google.com/apis/api/indexing.googleapis.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-stone-500 hover:text-[#9A3412] flex items-center gap-1 font-medium"
                  >
                    <span>Google Cloud Console</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    Save Google Key
                  </button>
                </div>
              </form>
            </div>

            {/* Daily Quota Tracking */}
            <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-stone-900 font-serif flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-600" />
                <span>Google Daily Quota</span>
              </h3>

              <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50/40 rounded-2xl border border-amber-200 text-center space-y-2">
                <div className="text-3xl font-extrabold font-serif text-[#9A3412]">
                  {googleConfig.dailyQuotaUsed} / {googleConfig.dailyQuotaLimit}
                </div>
                <p className="text-[11px] text-stone-600 font-medium">URLs pushed today (Resets daily at 00:00 UTC)</p>
                <div className="w-full bg-amber-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#9A3412] h-full transition-all"
                    style={{
                      width: `${Math.min(100, (googleConfig.dailyQuotaUsed / googleConfig.dailyQuotaLimit) * 100)}%`
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2 text-xs text-stone-600">
                <div className="flex items-center justify-between">
                  <span>Target Engine:</span>
                  <span className="font-bold text-stone-900">Google Search (Googlebot)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Supported Actions:</span>
                  <span className="font-mono text-emerald-700 font-bold">URL_UPDATED, URL_DELETED</span>
                </div>
              </div>
            </div>
          </div>

          {/* Submission Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Single URL Submit */}
            <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-stone-900 font-serif flex items-center gap-2">
                <Send className="w-4 h-4 text-[#9A3412]" />
                <span>Push Single URL to Google</span>
              </h3>

              <form onSubmit={handleGoogleSingleSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Target URL</label>
                  <input
                    type="text"
                    value={googleSingleUrl}
                    onChange={(e) => setGoogleSingleUrl(e.target.value)}
                    placeholder="https://www.newsdarshan.in/today or /festivals/diwali-2027"
                    className="w-full text-xs font-mono p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
                    required
                  />
                </div>

                <div className="flex items-center gap-4 text-xs font-semibold">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="googleAction"
                      checked={googleActionType === 'URL_UPDATED'}
                      onChange={() => setGoogleActionType('URL_UPDATED')}
                      className="text-[#9A3412]"
                    />
                    <span>URL_UPDATED (Publish / Refresh)</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="googleAction"
                      checked={googleActionType === 'URL_DELETED'}
                      onChange={() => setGoogleActionType('URL_DELETED')}
                      className="text-[#9A3412]"
                    />
                    <span>URL_DELETED (De-index)</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Notification to Googlebot</span>
                </button>
              </form>
            </div>

            {/* Batch Push */}
            <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-stone-900 font-serif flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#9A3412]" />
                <span>1-Click Priority Batch Push</span>
              </h3>
              <p className="text-xs text-stone-600">
                Instantly notifies Google to crawl key hub pages: Homepage, Today's Live Panchang, Choghadiya, 2027 Calendar Months, Marathi Calendar, Gujarati Calendar.
              </p>

              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-[11px] font-mono text-stone-600 space-y-1">
                <div>• https://www.newsdarshan.in/</div>
                <div>• https://www.newsdarshan.in/today</div>
                <div>• https://www.newsdarshan.in/hindu-calendar-2027</div>
                <div>• https://www.newsdarshan.in/hindu-calendar-2027/january ... june</div>
              </div>

              <button
                type="button"
                onClick={handleGoogleBatchSubmit}
                disabled={isProcessing}
                className="w-full py-2.5 bg-stone-900 hover:bg-black text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Submit Priority Batch to Google</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: BING INSTANT INDEXING (INDEXNOW API) */}
      {/* ========================================================================= */}
      {activeTab === 'bing' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Bing IndexNow Key Configuration */}
            <div className="lg:col-span-2 p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-stone-900 font-serif flex items-center gap-2">
                  <Key className="w-4 h-4 text-blue-600" />
                  <span>Bing / IndexNow API Key &amp; Verification File</span>
                </h3>
                {bingConfig.apiKey ? (
                  <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-[11px] font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Configured
                  </span>
                ) : (
                  <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full text-[11px] font-bold flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> Key Missing
                  </span>
                )}
              </div>

              <form onSubmit={handleSaveBingConfig} className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-stone-700">32-Character IndexNow Key</label>
                    <button
                      type="button"
                      onClick={handleGenerateBingKey}
                      className="text-[11px] text-[#9A3412] hover:underline font-bold cursor-pointer"
                    >
                      Generate New Key
                    </button>
                  </div>
                  <input
                    type="text"
                    value={bingApiKeyInput}
                    onChange={(e) => setBingApiKeyInput(e.target.value)}
                    placeholder="e.g. 3a9f8b72c4e14d69a2d83f71c459810b"
                    className="w-full text-xs font-mono p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Key Location URL (TXT Verification File)</label>
                  <input
                    type="text"
                    value={bingKeyLocationInput}
                    onChange={(e) => setBingKeyLocationInput(e.target.value)}
                    placeholder="https://www.newsdarshan.in/3a9f8b72c4e14d69a2d83f71c459810b.txt"
                    className="w-full text-xs font-mono p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Search Engine Endpoint</label>
                    <select
                      value={bingHostInput}
                      onChange={(e) => setBingHostInput(e.target.value)}
                      className="w-full text-xs font-medium p-2.5 rounded-xl border border-stone-300"
                    >
                      <option value="api.indexnow.org">api.indexnow.org (Bing, Yandex, Naver, Seznam)</option>
                      <option value="www.bing.com">www.bing.com</option>
                      <option value="yandex.com">yandex.com</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Bing Webmaster API Key</label>
                    <input
                      type="text"
                      value={bingConfig.bingWebmasterKey}
                      onChange={(e) =>
                        setBingConfig({ ...bingConfig, bingWebmasterKey: e.target.value })
                      }
                      placeholder="MS_WEBMASTER_..."
                      className="w-full text-xs font-mono p-2.5 rounded-xl border border-stone-300"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={handleDownloadKeyFile}
                    className="px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download {bingApiKeyInput ? `${bingApiKeyInput.substring(0, 8)}...txt` : 'key.txt'}</span>
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    Save Bing Key
                  </button>
                </div>
              </form>
            </div>

            {/* IndexNow Ecosystem Info */}
            <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-stone-900 font-serif flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-600" />
                <span>IndexNow Network</span>
              </h3>

              <div className="p-3 bg-blue-50/60 rounded-2xl border border-blue-200 text-xs text-blue-900 space-y-2">
                <p className="font-semibold">One request notifies all IndexNow search engines simultaneously:</p>
                <div className="grid grid-cols-2 gap-1 text-[11px] font-medium">
                  <div>✓ Microsoft Bing</div>
                  <div>✓ Yandex Search</div>
                  <div>✓ Seznam.cz</div>
                  <div>✓ Naver Search</div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-stone-600">
                <div className="flex items-center justify-between">
                  <span>Batch Capacity:</span>
                  <span className="font-bold text-stone-900">Up to 10,000 URLs / request</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Submissions Today:</span>
                  <span className="font-bold text-blue-700">{bingConfig.dailySubmissionsCount || 0} URLs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Submissions Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Single URL */}
            <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-stone-900 font-serif flex items-center gap-2">
                <Send className="w-4 h-4 text-blue-600" />
                <span>Submit Single URL to Bing</span>
              </h3>

              <form onSubmit={handleBingSingleSubmit} className="space-y-3">
                <input
                  type="text"
                  value={bingSingleUrl}
                  onChange={(e) => setBingSingleUrl(e.target.value)}
                  placeholder="https://www.newsdarshan.in/marathi-calendar-2027"
                  className="w-full text-xs font-mono p-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  required
                />

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Push to Bing IndexNow</span>
                </button>
              </form>
            </div>

            {/* Batch Submit */}
            <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-stone-900 font-serif flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>Broadcast All 2027 Pages to Bing</span>
              </h3>
              <p className="text-xs text-stone-600">
                Pushes 50+ Hindu calendar, 11 regional traditions, temples, tithis, and festival URLs to Bing in a single batch.
              </p>

              <button
                type="button"
                onClick={handleBingBatchSubmit}
                disabled={isProcessing}
                className="w-full py-2.5 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Zap className="w-3.5 h-3.5 text-amber-300" />
                <span>Broadcast 50+ URLs to Bing IndexNow</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: XML SITEMAP PINGER */}
      {/* ========================================================================= */}
      {activeTab === 'sitemap' && (
        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-stone-900 font-serif flex items-center gap-2">
              <Server className="w-4 h-4 text-[#9A3412]" />
              <span>Multi-Search-Engine Sitemap Ping Engine</span>
            </h3>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold text-[#9A3412] hover:underline flex items-center gap-1"
            >
              <span>View Live sitemap.xml</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
              <div className="font-bold text-xs text-stone-800">Google Sitemap Ping Endpoint</div>
              <div className="text-[11px] font-mono text-stone-500 break-all">
                https://www.google.com/ping?sitemap=https://www.newsdarshan.in/sitemap.xml
              </div>
            </div>

            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
              <div className="font-bold text-xs text-stone-800">Bing Sitemap Ping Endpoint</div>
              <div className="text-[11px] font-mono text-stone-500 break-all">
                https://www.bing.com/ping?sitemap=https://www.newsdarshan.in/sitemap.xml
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePingSearchEngines}
            disabled={isProcessing}
            className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Activity className="w-4 h-4" />
            <span>Dispatch Live Ping to Google &amp; Bing Crawlers</span>
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: LIVE LOGS STREAM */}
      {/* ========================================================================= */}
      {activeTab === 'logs' && (
        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-200">
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4 text-[#9A3412]" />
              <h3 className="text-base font-bold text-stone-900 font-serif">Indexing Request Activity Stream</h3>
              <span className="text-xs bg-stone-100 text-stone-700 px-2.5 py-0.5 rounded-full font-bold">
                {filteredLogs.length} Entries
              </span>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={logFilter}
                onChange={(e: any) => setLogFilter(e.target.value)}
                className="text-xs font-semibold p-1.5 rounded-lg border border-stone-300"
              >
                <option value="all">All Engines</option>
                <option value="google">Google Only</option>
                <option value="bing">Bing Only</option>
                <option value="sitemap">Sitemap Pings</option>
              </select>

              <button
                type="button"
                onClick={() => {
                  clearIndexingLogs();
                  refreshLogs();
                }}
                className="px-3 py-1.5 bg-stone-100 hover:bg-red-50 text-red-600 font-bold text-xs rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          {filteredLogs.length === 0 ? (
            <div className="text-center py-12 text-stone-400 text-xs">
              No indexing notifications logged yet. Submit a URL or batch to test the pipeline.
            </div>
          ) : (
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                          log.engine === 'google'
                            ? 'bg-red-100 text-red-800'
                            : log.engine === 'bing'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {log.engine}
                      </span>
                      <span className="font-mono font-bold text-stone-900 truncate max-w-xs sm:max-w-md">
                        {log.url}
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500">{log.message}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 text-[11px] text-stone-400 font-mono">
                    <span
                      className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                        log.status === 'SUCCESS'
                          ? 'bg-emerald-100 text-emerald-800'
                          : log.status === 'CONFIG_REQUIRED'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {log.status} ({log.statusCode})
                    </span>
                    <span>{log.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
