'use client';

import { useMemo, useState, type FormEvent } from 'react';
import { Check, ArrowRight, UserCheck, Search } from 'lucide-react';
import {
  LOCATIONS,
  LOCATION_ZONES,
  getPublicAreaLabel,
  type CustomerProfile,
} from '../shared/locations.ts';

interface RegisterPageProps {
  currentCustomer: CustomerProfile | null;
  onSaveCustomer: (data: { name: string; phone: string; locationCode: string }) => Promise<CustomerProfile>;
  onGoToRequest: () => void;
  onOpenPersonalPage?: (customerId: string) => void;
}

export function RegisterPage({
  currentCustomer,
  onSaveCustomer,
  onGoToRequest,
  onOpenPersonalPage,
}: RegisterPageProps) {
  const [name, setName] = useState(currentCustomer?.name ?? '');
  const [phone, setPhone] = useState(currentCustomer?.phone ?? '');
  const [locationCode, setLocationCode] = useState(currentCustomer?.locationCode ?? LOCATIONS[0].code);
  const [areaSearch, setAreaSearch] = useState('');
  const [activeZone, setActiveZone] = useState<string>('1');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedCustomer, setSavedCustomer] = useState<CustomerProfile | null>(null);

  const visibleAreas = useMemo(() => {
    const q = areaSearch.trim().toLowerCase();
    return LOCATIONS.filter((loc) => {
      if (q) {
        return (
          loc.name.toLowerCase().includes(q) ||
          loc.zoneName.toLowerCase().includes(q) ||
          loc.landmark.toLowerCase().includes(q)
        );
      }
      if (activeZone === 'all') return true;
      return loc.zoneCode === activeZone;
    });
  }, [areaSearch, activeZone]);

  const groupedVisibleAreas = useMemo(() => {
    return LOCATION_ZONES.map((zone) => ({
      zone,
      areas: visibleAreas.filter((a) => a.zoneCode === zone.zoneCode),
    })).filter((group) => group.areas.length > 0);
  }, [visibleAreas]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSavedCustomer(null);

    if (!name.trim() || !phone.trim() || !locationCode) {
      setError('Please enter your name, phone number, and pick your area.');
      return;
    }

    try {
      setSaving(true);
      const saved = await onSaveCustomer({
        name: name.trim(),
        phone: phone.trim(),
        locationCode,
      });
      setSavedCustomer(saved);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save your details.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-white border border-stone-200 rounded-lg p-6 sm:p-10 max-w-3xl mx-auto">
      <div className="pb-6 border-b border-stone-200">
        <p className="text-sm font-semibold text-emerald-800">Step 1 · Your Details</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-stone-900">
          Enter your name, phone number, and Kohat area
        </h1>
        <p className="mt-2 text-base text-stone-600">
          We match you with the nearest shopkeepers across all of Kohat.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="reg-name" className="block text-base font-semibold text-stone-900 mb-2">
              Your Name
            </label>
            <input
              id="reg-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Bilal Ahmed"
              className="w-full h-14 px-4 text-lg text-stone-900 bg-white border-2 border-stone-300 rounded-lg focus:outline-none focus:border-emerald-700"
            />
          </div>

          <div>
            <label htmlFor="reg-phone" className="block text-base font-semibold text-stone-900 mb-2">
              Phone Number
            </label>
            <input
              id="reg-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+92 300 1234567"
              className="w-full h-14 px-4 text-lg font-mono text-stone-900 bg-white border-2 border-stone-300 rounded-lg focus:outline-none focus:border-emerald-700"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="block text-base font-semibold text-stone-900">
                Pick Your Area in Kohat ({LOCATIONS.length} areas)
              </span>
              <p className="text-sm text-stone-600 mt-0.5">
                Selected: <strong className="text-emerald-800">{getPublicAreaLabel(locationCode)}</strong>
              </p>
            </div>
          </div>

          {/* Search box */}
          <div className="relative">
            <Search className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={areaSearch}
              onChange={(e) => setAreaSearch(e.target.value)}
              placeholder="Type your area name (e.g. KDA, Cantt, Jungle Khel, Usterzai, Lachi, Gumbat)..."
              className="w-full h-12 pl-11 pr-4 text-base text-stone-900 bg-[#F7F6F2] border-2 border-stone-300 rounded-lg focus:outline-none focus:border-emerald-700"
            />
          </div>

          {/* Zone filter tabs */}
          {!areaSearch.trim() && (
            <div className="flex flex-wrap gap-2">
              {LOCATION_ZONES.map((zone) => {
                const isActive = activeZone === zone.zoneCode;
                return (
                  <button
                    key={zone.zoneCode}
                    type="button"
                    onClick={() => setActiveZone(zone.zoneCode)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-stone-900 border-stone-900 text-white'
                        : 'bg-white border-stone-300 text-stone-800 hover:border-stone-500'
                    }`}
                  >
                    {zone.name}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setActiveZone('all')}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                  activeZone === 'all'
                    ? 'bg-stone-900 border-stone-900 text-white'
                    : 'bg-white border-stone-300 text-stone-800 hover:border-stone-500'
                }`}
              >
                Show All ({LOCATIONS.length})
              </button>
            </div>
          )}

          {groupedVisibleAreas.length === 0 ? (
            <div className="p-6 rounded-lg bg-[#F7F6F2] border border-stone-200 text-center">
              <p className="text-base font-semibold text-stone-900">No area found for &ldquo;{areaSearch}&rdquo;</p>
              <button
                type="button"
                onClick={() => {
                  setAreaSearch('');
                  setActiveZone('all');
                }}
                className="mt-2 text-sm font-semibold text-emerald-800 hover:underline cursor-pointer"
              >
                Show all Kohat areas
              </button>
            </div>
          ) : (
            <div className="space-y-5 max-h-[420px] overflow-y-auto pr-1">
              {groupedVisibleAreas.map(({ zone, areas }) => (
                <div key={zone.zoneCode} className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-1.5 sticky top-0 bg-white z-10">
                    <h2 className="text-sm font-bold text-stone-900">{zone.name}</h2>
                    <span className="text-xs text-stone-500">{zone.landmark}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {areas.map((loc) => {
                      const isSelected = locationCode === loc.code;
                      return (
                        <button
                          key={loc.code}
                          type="button"
                          onClick={() => setLocationCode(loc.code)}
                          className={`min-h-[64px] p-3.5 rounded-lg border-2 text-left transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                            isSelected
                              ? 'bg-emerald-50 border-emerald-700 text-stone-900'
                              : 'bg-white border-stone-200 text-stone-800 hover:border-stone-400'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-base font-bold text-stone-900">{loc.name}</div>
                            <div className="text-xs text-stone-600 mt-0.5">{loc.landmark}</div>
                          </div>
                          <div
                            className={`w-6 h-6 rounded border-2 flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-emerald-700 border-emerald-700 text-white'
                                : 'bg-white border-stone-300 text-transparent'
                            }`}
                          >
                            <Check className="w-4 h-4" strokeWidth={3} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {error && (
          <div className="p-4 rounded-lg bg-red-50 border border-red-300 text-red-900 text-base font-medium">
            {error}
          </div>
        )}

        {savedCustomer && (
          <div className="p-5 rounded-lg bg-emerald-50 border border-emerald-300 space-y-4">
            <div className="text-emerald-950">
              <p className="font-bold text-base">Saved! Your personal page is ready.</p>
              <p className="text-sm text-emerald-900 mt-0.5">
                {savedCustomer.name} · {getPublicAreaLabel(savedCustomer.locationCode)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onGoToRequest}
                className="min-h-[48px] px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                Next: Send Request
                <ArrowRight className="w-4 h-4" />
              </button>
              {onOpenPersonalPage && (
                <button
                  type="button"
                  onClick={() => onOpenPersonalPage(savedCustomer.id)}
                  className="min-h-[48px] px-5 py-2.5 bg-white border border-emerald-700 text-emerald-900 hover:bg-emerald-100 font-semibold rounded-lg inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <UserCheck className="w-4 h-4" />
                  Open My Personal Page
                </button>
              )}
            </div>
          </div>
        )}

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="submit"
            disabled={saving}
            className="w-full sm:w-auto min-h-[54px] px-8 py-3 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-lg font-bold rounded-lg transition-colors cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save My Details'}
          </button>

          {currentCustomer && !savedCustomer && (
            <div className="flex flex-col sm:items-end gap-1">
              <button
                type="button"
                onClick={onGoToRequest}
                className="text-sm font-semibold text-emerald-800 hover:underline underline-offset-4 cursor-pointer text-left sm:text-right"
              >
                Saved as {currentCustomer.name} — Send Request
              </button>
              {onOpenPersonalPage && (
                <button
                  type="button"
                  onClick={() => onOpenPersonalPage(currentCustomer.id)}
                  className="text-sm font-medium text-stone-700 hover:text-stone-900 underline underline-offset-4 cursor-pointer text-left sm:text-right"
                >
                  Open My Personal Page
                </button>
              )}
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
