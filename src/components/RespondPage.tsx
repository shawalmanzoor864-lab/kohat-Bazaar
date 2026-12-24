'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { Check, Phone, CheckCircle2, ArrowRight } from 'lucide-react';
import {
  LOCATION_ZONES,
  REGISTERED_SHOPS,
  calculateDistanceKm,
  formatDistanceLabel,
  getLocationsByZone,
  getProximityMessage,
  getPublicAreaLabel,
  type ItemRequest,
  type ShopResponse,
} from '../shared/locations.ts';
import { ItemPhoto } from './ItemPhoto.tsx';

interface RespondPageProps {
  requests: ItemRequest[];
  responses: ShopResponse[];
  selectedRequestId: string | null;
  loading?: boolean;
  onSelectRequest: (id: string) => void;
  onSubmitResponse: (
    requestId: string,
    data: {
      shopName: string;
      shopPhone: string;
      locationCode: string;
      hasItem: boolean;
      price: string;
      readyTime: string;
      answerNote: string;
    }
  ) => Promise<ShopResponse>;
  onGoToTrack: (requestId: string) => void;
}

const READY_TIMES = ['15 mins', '30 mins', '1 hour', 'Today'];

export function RespondPage({
  requests,
  responses,
  selectedRequestId,
  loading = false,
  onSelectRequest,
  onSubmitResponse,
  onGoToTrack,
}: RespondPageProps) {
  const approvedRequests = requests.filter(
    (r) => r.status === 'approved' || r.status === 'matched'
  );
  const activeRequest =
    approvedRequests.find((r) => r.id === selectedRequestId) ??
    approvedRequests[0] ??
    null;

  const [shopName, setShopName] = useState(REGISTERED_SHOPS[0].shopName);
  const [shopPhone, setShopPhone] = useState(REGISTERED_SHOPS[0].phone);
  const [locationCode, setLocationCode] = useState(REGISTERED_SHOPS[0].locationCode);
  const [hasItem, setHasItem] = useState(true);
  const [price, setPrice] = useState('');
  const [readyTime, setReadyTime] = useState('15 mins');
  const [answerNote, setAnswerNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sentResponse, setSentResponse] = useState<ShopResponse | null>(null);

  useEffect(() => {
    setSentResponse(null);
    setError('');
  }, [activeRequest?.id]);

  function fillSampleShop(shopId: string) {
    const found = REGISTERED_SHOPS.find((s) => s.id === shopId);
    if (!found) return;
    setShopName(found.shopName);
    setShopPhone(found.phone);
    setLocationCode(found.locationCode);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!activeRequest) return;
    setError('');

    if (!shopName.trim() || !shopPhone.trim() || !price.trim()) {
      setError('Please enter your shop name, phone number, and price.');
      return;
    }

    try {
      setSubmitting(true);
      const created = await onSubmitResponse(activeRequest.id, {
        shopName: shopName.trim(),
        shopPhone: shopPhone.trim(),
        locationCode,
        hasItem,
        price: price.trim(),
        readyTime: readyTime.trim() || '30 mins',
        answerNote: answerNote.trim() || 'Available at our shop now.',
      });
      setSentResponse(created);
      setPrice('');
      setAnswerNote('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send your reply.');
    } finally {
      setSubmitting(false);
    }
  }

  if (!activeRequest) {
    if (loading) {
      return (
        <div className="bg-white border border-stone-200 rounded-lg p-10 text-center max-w-2xl mx-auto">
          <p className="text-base text-stone-600">Loading approved requests...</p>
        </div>
      );
    }
    return (
      <div className="bg-white border border-stone-200 rounded-lg p-10 text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-stone-900">No Requests Waiting Right Now</h1>
        <p className="mt-2 text-base text-stone-600">
          When Admin approves a customer request and sends the WhatsApp link, you can open that item here and reply.
        </p>
      </div>
    );
  }

  const computedDistance = calculateDistanceKm(activeRequest.locationCode, locationCode);
  const proximityHint = getProximityMessage(activeRequest.locationCode, locationCode, false);
  const existingResponses = responses.filter((r) => r.requestId === activeRequest.id);
  const acceptedMatch = existingResponses.find((r) => r.accepted);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <section className="lg:col-span-5 bg-white border border-stone-200 rounded-lg p-6 space-y-5">
        <div>
          <p className="text-sm font-semibold text-emerald-800">Step 4 · Item From WhatsApp Link</p>
          <h1 className="mt-1 text-xl font-bold text-stone-900">What Customer Wants</h1>
        </div>

        {approvedRequests.length > 1 && (
          <div>
            <label htmlFor="pick-req" className="block text-sm font-semibold text-stone-700 mb-1.5">
              Switch Item:
            </label>
            <select
              id="pick-req"
              value={activeRequest.id}
              onChange={(e) => onSelectRequest(e.target.value)}
              className="w-full h-12 px-3.5 bg-[#F7F6F2] border border-stone-300 rounded-lg text-sm font-medium text-stone-900 focus:outline-none focus:border-emerald-700"
            >
              {approvedRequests.map((req) => (
                <option key={req.id} value={req.id}>
                  {req.id} · {req.description.slice(0, 48)}
                </option>
              ))}
            </select>
          </div>
        )}

        <ItemPhoto
          src={activeRequest.imageUrl}
          alt={activeRequest.description}
          className="w-full h-60"
        />

        <div className="text-sm text-stone-600">
          <span className="font-mono font-semibold text-stone-900">{activeRequest.id}</span>
          <span className="mx-2">·</span>
          <span>Qty: <strong className="text-stone-900 tabular-nums">{activeRequest.quantity}</strong></span>
          <span className="mx-2">·</span>
          <span>{getPublicAreaLabel(activeRequest.locationCode)}</span>
        </div>

        <p className="text-lg font-semibold text-stone-900 leading-snug">
          {activeRequest.description}
        </p>

        {acceptedMatch && (
          <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-300 space-y-2">
            <p className="text-sm font-bold text-emerald-950">
              Customer accepted {acceptedMatch.shopName}
            </p>
            <a
              href={`tel:${activeRequest.customerPhone}`}
              className="min-h-[44px] px-4 py-2 bg-emerald-700 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call Customer: {activeRequest.customerPhone}
            </a>
          </div>
        )}
      </section>

      <section className="lg:col-span-7 bg-white border border-stone-200 rounded-lg p-6 sm:p-8">
        <div className="pb-5 border-b border-stone-200">
          <h2 className="text-2xl font-bold text-stone-900">Reply to This Request</h2>
          <p className="mt-1 text-base text-stone-600">
            Answer the customer&apos;s question and give your price.
          </p>
        </div>

        {sentResponse && (
          <div className="mt-5 p-5 rounded-lg bg-emerald-50 border border-emerald-300 space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-emerald-950">Reply sent to customer!</p>
                <p className="text-sm text-emerald-900 mt-0.5">
                  {getProximityMessage(activeRequest.locationCode, sentResponse.locationCode, false)} ·{' '}
                  <span className="font-mono">{formatDistanceLabel(sentResponse.distanceKm)}</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onGoToTrack(activeRequest.id)}
              className="min-h-[44px] px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer"
            >
              View Request Status
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div>
            <span className="block text-base font-semibold text-stone-900 mb-2">
              1. Do you have this item?
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setHasItem(true)}
                className={`min-h-[52px] px-4 py-3 rounded-lg border-2 font-semibold text-base flex items-center justify-center gap-2 cursor-pointer ${
                  hasItem
                    ? 'bg-emerald-700 border-emerald-700 text-white'
                    : 'bg-white border-stone-300 text-stone-800 hover:border-stone-400'
                }`}
              >
                <Check className="w-5 h-5" />
                Yes, I Have It
              </button>
              <button
                type="button"
                onClick={() => setHasItem(false)}
                className={`min-h-[52px] px-4 py-3 rounded-lg border-2 font-semibold text-base flex items-center justify-center gap-2 cursor-pointer ${
                  !hasItem
                    ? 'bg-stone-900 border-stone-900 text-white'
                    : 'bg-white border-stone-300 text-stone-800 hover:border-stone-400'
                }`}
              >
                Similar Item
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="resp-price" className="block text-base font-semibold text-stone-900 mb-2">
                2. Your Price
              </label>
              <input
                id="resp-price"
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Rs. 380 total"
                className="w-full h-13 px-4 text-lg text-stone-900 bg-white border-2 border-stone-300 rounded-lg focus:outline-none focus:border-emerald-700"
              />
            </div>

            <div>
              <span className="block text-base font-semibold text-stone-900 mb-2">
                3. Ready In
              </span>
              <div className="grid grid-cols-2 gap-2">
                {READY_TIMES.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setReadyTime(time)}
                    className={`min-h-[44px] px-3 py-2 rounded-lg border-2 text-sm font-semibold cursor-pointer ${
                      readyTime === time
                        ? 'bg-emerald-50 border-emerald-700 text-emerald-950'
                        : 'bg-white border-stone-200 text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="resp-note" className="block text-base font-semibold text-stone-900 mb-2">
              4. Answer to Customer
            </label>
            <textarea
              id="resp-note"
              rows={3}
              value={answerNote}
              onChange={(e) => setAnswerNote(e.target.value)}
              placeholder="Yes, fresh stock is available at our shop right now."
              className="w-full p-4 text-base text-stone-900 bg-white border-2 border-stone-300 rounded-lg focus:outline-none focus:border-emerald-700"
            />
          </div>

          <div className="pt-4 border-t border-stone-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-base font-semibold text-stone-900">
                5. Your Shop Info
              </span>
              <div className="flex flex-wrap gap-2">
                {REGISTERED_SHOPS.slice(0, 3).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => fillSampleShop(s.id)}
                    className="px-2.5 py-1 text-xs font-medium bg-[#F7F6F2] border border-stone-300 hover:border-stone-400 text-stone-800 rounded-md cursor-pointer"
                  >
                    {s.shopName}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="shop-name" className="block text-sm font-semibold text-stone-700 mb-1.5">
                  Shop Name
                </label>
                <input
                  id="shop-name"
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  className="w-full h-12 px-4 text-base text-stone-900 bg-white border-2 border-stone-300 rounded-lg focus:outline-none focus:border-emerald-700"
                />
              </div>
              <div>
                <label htmlFor="shop-phone" className="block text-sm font-semibold text-stone-700 mb-1.5">
                  Shop Phone
                </label>
                <input
                  id="shop-phone"
                  type="tel"
                  value={shopPhone}
                  onChange={(e) => setShopPhone(e.target.value)}
                  className="w-full h-12 px-4 text-base font-mono text-stone-900 bg-white border-2 border-stone-300 rounded-lg focus:outline-none focus:border-emerald-700"
                />
              </div>
            </div>

            <div>
              <label htmlFor="shop-loc" className="block text-sm font-semibold text-stone-700 mb-1.5">
                Shop Area in Kohat ({proximityHint} · {formatDistanceLabel(computedDistance)})
              </label>
              <select
                id="shop-loc"
                value={locationCode}
                onChange={(e) => setLocationCode(e.target.value)}
                className="w-full h-12 px-4 text-base text-stone-900 bg-white border-2 border-stone-300 rounded-lg focus:outline-none focus:border-emerald-700"
              >
                {LOCATION_ZONES.map((zone) => (
                  <optgroup key={zone.zoneCode} label={zone.name}>
                    {getLocationsByZone(zone.zoneCode).map((loc) => (
                      <option key={loc.code} value={loc.code}>
                        {loc.name} — {loc.landmark}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-lg bg-red-50 border border-red-300 text-red-900 text-base font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[56px] px-6 py-3.5 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-lg font-bold rounded-lg transition-colors cursor-pointer"
          >
            {submitting ? 'Sending...' : 'Send My Answer'}
          </button>
        </form>
      </section>
    </div>
  );
}
