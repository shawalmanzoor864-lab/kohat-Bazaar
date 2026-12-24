'use client';

import { useState, useRef, type FormEvent, type ChangeEvent } from 'react';
import { Camera, Minus, Plus, ArrowRight, CheckCircle2 } from 'lucide-react';
import { compressImageFile } from '../utils/imageHelper.ts';
import {
  getLocationByCode,
  getPublicAreaLabel,
  type CustomerProfile,
  type ItemRequest,
} from '../shared/locations.ts';
import { ItemPhoto } from './ItemPhoto.tsx';

interface RequestPageProps {
  currentCustomer: CustomerProfile | null;
  loading?: boolean;
  onGoToRegister: () => void;
  onGoToTrack: (requestId: string) => void;
  onSubmitRequest: (data: {
    customerId: string;
    customerName: string;
    customerPhone: string;
    locationCode: string;
    imageUrl: string;
    quantity: number;
    description: string;
  }) => Promise<ItemRequest>;
}

export function RequestPage({
  currentCustomer,
  loading = false,
  onGoToRegister,
  onGoToTrack,
  onSubmitRequest,
}: RequestPageProps) {
  const [imageUrl, setImageUrl] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [description, setDescription] = useState('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [createdRequest, setCreatedRequest] = useState<ItemRequest | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    try {
      setUploading(true);
      const dataUrl = await compressImageFile(file);
      setImageUrl(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load this photo.');
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!currentCustomer) {
      setError('Please enter your name, phone, and area on the Register page first.');
      return;
    }
    if (!description.trim()) {
      setError('Please write what item you are looking for.');
      return;
    }

    try {
      setSubmitting(true);
      const created = await onSubmitRequest({
        customerId: currentCustomer.id,
        customerName: currentCustomer.name,
        customerPhone: currentCustomer.phone,
        locationCode: currentCustomer.locationCode,
        imageUrl,
        quantity,
        description: description.trim(),
      });
      setCreatedRequest(created);
      setDescription('');
      setQuantity(1);
      setImageUrl('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send your request.');
    } finally {
      setSubmitting(false);
    }
  }

  const area = currentCustomer ? getLocationByCode(currentCustomer.locationCode) : null;

  return (
    <div className="bg-white border border-stone-200 rounded-lg p-6 sm:p-10 max-w-3xl mx-auto">
      <div className="pb-6 border-b border-stone-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-emerald-800">Step 2 · Ask for an Item</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-stone-900">
            Send a picture and tell shops what you need
          </h1>
        </div>
        {currentCustomer && (
          <button
            type="button"
            onClick={onGoToRegister}
            className="text-sm font-medium text-stone-600 hover:text-stone-900 underline underline-offset-4 text-left sm:text-right shrink-0 cursor-pointer"
          >
            {currentCustomer.name} · {getPublicAreaLabel(currentCustomer.locationCode)}
          </button>
        )}
      </div>

      {!loading && !currentCustomer && (
        <div className="mt-6 p-5 rounded-lg bg-amber-50 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-base font-medium text-amber-950">
            First, save your name, phone number, and area so shops know where you are.
          </p>
          <button
            type="button"
            onClick={onGoToRegister}
            className="min-h-[48px] px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            Go to Register
          </button>
        </div>
      )}

      {createdRequest && (
        <div className="mt-6 p-5 rounded-lg bg-emerald-50 border border-emerald-300 space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-lg font-bold text-emerald-950">
                Sent to Admin for Check ({createdRequest.id})
              </h2>
              <p className="text-sm text-emerald-900 mt-1">
                As soon as Admin approves it, the link goes straight to the {area?.whatsappChannel} WhatsApp group.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onGoToTrack(createdRequest.id)}
              className="min-h-[48px] px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer"
            >
              View on My Personal Page
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCreatedRequest(null)}
              className="min-h-[48px] px-5 py-2.5 bg-white border border-stone-300 text-stone-900 font-semibold rounded-lg hover:bg-stone-50 cursor-pointer"
            >
              Ask for Another Item
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-7 space-y-7">
        <div>
          <span className="block text-base font-semibold text-stone-900 mb-2">
            1. Add a Photo of the Item
          </span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          {imageUrl ? (
            <div className="space-y-3">
              <ItemPhoto src={imageUrl} alt="Item you want to buy" className="w-full h-64" />
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-[44px] px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-900 font-semibold rounded-lg cursor-pointer"
                >
                  Change Photo
                </button>
                <button
                  type="button"
                  onClick={() => setImageUrl('')}
                  className="min-h-[44px] px-4 py-2 bg-white border border-stone-300 hover:bg-stone-50 text-stone-700 font-medium rounded-lg cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="w-full min-h-[160px] p-6 rounded-lg border-2 border-dashed border-stone-300 hover:border-emerald-700 bg-[#F7F6F2] hover:bg-emerald-50/40 transition-colors flex flex-col items-center justify-center gap-2.5 text-center cursor-pointer"
            >
              <Camera className="w-8 h-8 text-emerald-700" />
              <p className="text-lg font-bold text-stone-900">
                {uploading ? 'Loading photo...' : 'Tap here to take or choose a photo'}
              </p>
              <p className="text-sm text-stone-600">
                Shopkeepers understand what you need faster when they see a photo
              </p>
            </button>
          )}
        </div>

        <div className="pt-2 border-t border-stone-200">
          <span className="block text-base font-semibold text-stone-900 mb-2">
            2. How Many Do You Need?
          </span>
          <div className="inline-flex items-center gap-3 border-2 border-stone-300 rounded-lg p-1.5 bg-white">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-12 h-12 rounded-md bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-900 cursor-pointer"
            >
              <Minus className="w-5 h-5" />
            </button>
            <input
              type="number"
              min={1}
              max={999}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
              className="w-20 text-center text-2xl font-bold font-mono tabular-nums text-stone-900 bg-transparent focus:outline-none"
            />
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-12 h-12 rounded-md bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-900 cursor-pointer"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="pt-2 border-t border-stone-200">
          <label htmlFor="req-desc" className="block text-base font-semibold text-stone-900 mb-2">
            3. What Do You Need? (Write size, brand, or question)
          </label>
          <textarea
            id="req-desc"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Example: 2 kg fresh red tomatoes and green chilies. Are they fresh today?"
            className="w-full p-4 text-lg text-stone-900 bg-white border-2 border-stone-300 rounded-lg focus:outline-none focus:border-emerald-700"
          />
        </div>

        {error && (
          <div className="p-4 rounded-lg bg-red-50 border border-red-300 text-red-900 text-base font-medium">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting || !currentCustomer}
          className="w-full min-h-[56px] px-6 py-3.5 bg-emerald-700 hover:bg-emerald-800 disabled:bg-stone-300 disabled:text-stone-600 text-white text-lg font-bold rounded-lg transition-colors cursor-pointer"
        >
          {submitting ? 'Sending...' : 'Send Request to Admin'}
        </button>
      </form>
    </div>
  );
}
