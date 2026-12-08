import React, { useState } from 'react';
import {
  MapPin,
  Plus,
  Trash2,
  Edit2,
  Check,
  Save,
  Search,
  Globe,
  Compass,
  Clock,
  Sparkles
} from 'lucide-react';
import { CITIES } from '../../data/panchangEngine';
import { CityInfo } from '../../types';

interface PanchangCityManagerProps {
  onShowNotification: (msg: string) => void;
}

export default function PanchangCityManager({ onShowNotification }: PanchangCityManagerProps) {
  const [cityList, setCityList] = useState<CityInfo[]>(CITIES);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRegion, setFilterRegion] = useState<'all' | 'india' | 'nri'>('all');
  const [editingCity, setEditingCity] = useState<CityInfo | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // New City Form State
  const [newCity, setNewCity] = useState<Partial<CityInfo>>({
    id: '',
    name: '',
    nameHi: '',
    state: '',
    country: 'India',
    latitude: 28.61,
    longitude: 77.20,
    timezone: 'Asia/Kolkata',
    category: 'metro'
  });

  const filteredCities = cityList.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.state && c.state.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (c.nameHi && c.nameHi.includes(searchQuery));
    if (!matchesSearch) return false;
    const isNRI = c.category === 'international' || c.category === 'north_america' || c.category === 'europe_uk' || c.category === 'middle_east' || c.category === 'oceania' || c.category === 'diaspora' || (c.country && c.country !== 'India');
    if (filterRegion === 'india') return !isNRI;
    if (filterRegion === 'nri') return isNRI;
    return true;
  });

  const handleSaveEditCity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCity) return;
    setCityList((prev) => prev.map((c) => (c.id === editingCity.id ? editingCity : c)));
    setEditingCity(null);
    onShowNotification(`✅ City coordinates for ${editingCity.name} updated!`);
  };

  const handleAddCity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCity.name || !newCity.id) {
      alert('Please provide city ID and English Name');
      return;
    }
    const created: CityInfo = {
      id: newCity.id.toLowerCase().replace(/\s+/g, '-'),
      name: newCity.name,
      nameHi: newCity.nameHi || newCity.name,
      state: newCity.state || 'State',
      country: newCity.country || 'India',
      latitude: Number(newCity.latitude) || 28.61,
      longitude: Number(newCity.longitude) || 77.20,
      timezone: newCity.timezone || 'Asia/Kolkata',
      category: (newCity.category as any) || 'metro'
    };
    setCityList((prev) => [created, ...prev]);
    setShowAddModal(false);
    setNewCity({
      id: '',
      name: '',
      nameHi: '',
      state: '',
      country: 'India',
      latitude: 28.61,
      longitude: 77.20,
      timezone: 'Asia/Kolkata',
      category: 'metro'
    });
    onShowNotification(`✅ Added new location: ${created.name} (${created.country})!`);
  };

  const handleDeleteCity = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to remove ${name}?`)) {
      setCityList((prev) => prev.filter((c) => c.id !== id));
      onShowNotification(`🗑️ Removed city: ${name}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
            <Compass className="w-4 h-4" />
            <span>Topocentric Ephemeris Coordinates</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-stone-900">Panchang &amp; City Coordinates Management</h2>
          <p className="text-xs text-stone-600 mt-1">
            Manage Indian pilgrimage hubs and global NRI diaspora cities for exact sunrise, sunset, and Tithi calculations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New City</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-5 bg-white rounded-3xl border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by city name, state, or Hindi name..."
            className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
          />
        </div>

        <div className="flex items-center gap-2">
          {[
            { id: 'all', label: `All Cities (${cityList.length})` },
            { id: 'india', label: '🇮🇳 India' },
            { id: 'nri', label: '🌍 Global NRI' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterRegion(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterRegion === tab.id
                  ? 'bg-amber-100 text-[#9A3412] border border-[#9A3412] font-extrabold shadow-2xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Cities Table */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-stone-100 text-stone-700 font-bold border-b border-stone-200">
                <th className="py-3 px-4">City / Region</th>
                <th className="py-3 px-4">Devanagari Name</th>
                <th className="py-3 px-4">State / Country</th>
                <th className="py-3 px-4">Coordinates (Lat / Lon)</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {filteredCities.map((city) => {
                const isNRI = city.category === 'international' || city.category === 'north_america' || city.category === 'europe_uk' || city.category === 'middle_east' || city.category === 'oceania' || city.category === 'diaspora' || (city.country && city.country !== 'India');
                return (
                  <tr key={city.id} className="hover:bg-amber-50/40 transition-colors">
                    <td className="py-3 px-4 font-bold text-stone-900 font-serif">
                      {city.name}
                      <span className="block font-mono text-[10px] text-stone-400">{city.id}</span>
                    </td>
                    <td className="py-3 px-4 font-medium text-stone-800">{city.nameHi || '—'}</td>
                    <td className="py-3 px-4 text-stone-600">
                      {city.state}, {city.country || 'India'}
                    </td>
                    <td className="py-3 px-4 font-mono text-stone-700">
                      {city.latitude}°N, {city.longitude}°E
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          isNRI ? 'bg-indigo-100 text-indigo-800' : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {isNRI ? 'Global NRI' : 'India Native'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => setEditingCity(city)}
                        className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer"
                        title="Edit City"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCity(city.id, city.name)}
                        className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors cursor-pointer"
                        title="Delete City"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit City Modal */}
      {editingCity && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-stone-300 shadow-2xl space-y-4 animate-in fade-in">
            <h3 className="text-lg font-bold text-stone-900 font-serif">Edit Coordinates: {editingCity.name}</h3>

            <form onSubmit={handleSaveEditCity} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">City Name (English)</label>
                <input
                  type="text"
                  value={editingCity.name}
                  onChange={(e) => setEditingCity({ ...editingCity, name: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">City Name (Devanagari/Hindi)</label>
                <input
                  type="text"
                  value={editingCity.nameHi || ''}
                  onChange={(e) => setEditingCity({ ...editingCity, nameHi: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Latitude (°N)</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={editingCity.latitude}
                    onChange={(e) => setEditingCity({ ...editingCity, latitude: parseFloat(e.target.value) })}
                    className="w-full text-xs p-2.5 rounded-xl border border-stone-300 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Longitude (°E)</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={editingCity.longitude}
                    onChange={(e) => setEditingCity({ ...editingCity, longitude: parseFloat(e.target.value) })}
                    className="w-full text-xs p-2.5 rounded-xl border border-stone-300 font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingCity(null)}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs rounded-xl cursor-pointer shadow-xs"
                >
                  Save Coordinates
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add City Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-stone-300 shadow-2xl space-y-4 animate-in fade-in">
            <h3 className="text-lg font-bold text-stone-900 font-serif">Add New Panchang Location</h3>

            <form onSubmit={handleAddCity} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">City ID (Slug)</label>
                <input
                  type="text"
                  value={newCity.id}
                  onChange={(e) => setNewCity({ ...newCity, id: e.target.value })}
                  placeholder="e.g. jaipur, dallas"
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300 font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">City Name (English)</label>
                <input
                  type="text"
                  value={newCity.name}
                  onChange={(e) => setNewCity({ ...newCity, name: e.target.value })}
                  placeholder="e.g. Jaipur"
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">City Name (Hindi/Native)</label>
                <input
                  type="text"
                  value={newCity.nameHi}
                  onChange={(e) => setNewCity({ ...newCity, nameHi: e.target.value })}
                  placeholder="e.g. जयपुर"
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Latitude (°N)</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={newCity.latitude}
                    onChange={(e) => setNewCity({ ...newCity, latitude: parseFloat(e.target.value) })}
                    className="w-full text-xs p-2.5 rounded-xl border border-stone-300 font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Longitude (°E)</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={newCity.longitude}
                    onChange={(e) => setNewCity({ ...newCity, longitude: parseFloat(e.target.value) })}
                    className="w-full text-xs p-2.5 rounded-xl border border-stone-300 font-mono"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Region Category</label>
                <select
                  value={newCity.category}
                  onChange={(e) => setNewCity({ ...newCity, category: e.target.value as any })}
                  className="w-full text-xs p-2.5 rounded-xl border border-stone-300 bg-white"
                >
                  <option value="metro">Metro (India)</option>
                  <option value="pilgrimage">Pilgrimage Tirth (India)</option>
                  <option value="north">North India</option>
                  <option value="south">South India</option>
                  <option value="international">International / NRI Hub</option>
                  <option value="north_america">North America (USA / Canada)</option>
                  <option value="europe_uk">UK &amp; Europe</option>
                  <option value="middle_east">Middle East / Gulf</option>
                  <option value="oceania">Australia / New Zealand</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#9A3412] hover:bg-[#7C2D12] text-white font-bold text-xs rounded-xl cursor-pointer shadow-xs"
                >
                  Add Location
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
