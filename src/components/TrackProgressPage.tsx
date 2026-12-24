'use client';

import { useState } from 'react';
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowLeft,
  Copy,
  Check,
} from 'lucide-react';
import {
  formatDistanceLabel,
  getPublicAreaLabel,
  getProximityMessage,
  sortResponsesByProximity,
  type CustomerProfile,
  type ItemRequest,
  type ShopResponse,
} from '../shared/locations.ts';
import { ItemPhoto } from './ItemPhoto.tsx';

interface TrackProgressPageProps {
  requests: ItemRequest[];
  responses: ShopResponse[];
  selectedRequestId: string | null;
  loading?: boolean;
  ownerCustomer?: CustomerProfile | null;
  isAdminView?: boolean;
  onBackToAdmin?: () => void;
  onGoToRegister?: () => void;
  onSelectRequest: (id: string) => void;
  onAcceptResponse: (requestId: string, responseId: string) => Promise<void>;
  onGoToRequest: () => void;
}

function cleanPhoneForWa(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

export function TrackProgressPage({
  requests,
  responses,
  selectedRequestId,
  loading = false,
  ownerCustomer = null,
  isAdminView = false,
  onBackToAdmin,
  onGoToRegister,
  onSelectRequest,
  onAcceptResponse,
  onGoToRequest,
}: TrackProgressPageProps) {
  const [copiedPersonalLink, setCopiedPersonalLink] = useState(false);

  const activeRequest =
    requests.find((r) => r.id === selectedRequestId) ?? requests[0] ?? null;

  async function handleCopyPersonalLink() {
    if (!ownerCustomer) return;
    const url = `${window.location.origin}/customer/${encodeURIComponent(ownerCustomer.id)}`;
    await navigator.clipboard.writeText(url);
    setCopiedPersonalLink(true);
    window.setTimeout(() => setCopiedPersonalLink(false), 2500);
  }

  const adminBar = isAdminView && ownerCustomer && (
    <div className="bg-stone-900 text-white rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="text-sm">
        <span className="font-bold">Admin View</span>
        <span className="mx-2 text-stone-400">·</span>
        <span>{ownerCustomer.name}</span>
        <span className="mx-2 text-stone-400">·</span>
        <span className="font-mono">{ownerCustomer.phone}</span>
        <span className="mx-2 text-stone-400">·</span>
        <span className="font-mono text-emerald-300">Code {ownerCustomer.locationCode}</span>
      </div>
      {onBackToAdmin && (
        <button
          type="button"
          onClick={onBackToAdmin}
          className="min-h-[40px] px-4 py-2 bg-white text-stone-900 hover:bg-stone-100 text-sm font-semibold rounded-lg inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Admin
        </button>
      )}
    </div>
  );

  const personalHeader = ownerCustomer && (
    <section className="bg-white border border-stone-200 rounded-lg p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <p className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">
          Personal Page
        </p>
        <h1 className="mt-1 text-xl sm:text-2xl font-bold text-stone-900">
          {ownerCustomer.name}
        </h1>
        <p className="text-sm text-stone-600 mt-0.5">
          {getPublicAreaLabel(ownerCustomer.locationCode)} · <span className="font-mono">{ownerCustomer.phone}</span>
        </p>
      </div>
      <div className="flex flex-wrap gap-2.5 shrink-0">
        <button
          type="button"
          onClick={handleCopyPersonalLink}
          className="min-h-[44px] px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-900 text-sm font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer"
        >
          {copiedPersonalLink ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
          {copiedPersonalLink ? 'Link Copied' : 'Copy My Link'}
        </button>
        {!isAdminView && (
          <button
            type="button"
            onClick={onGoToRequest}
            className="min-h-[44px] px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-lg cursor-pointer"
          >
            New Request
          </button>
        )}
      </div>
    </section>
  );

  if (!activeRequest) {
    if (loading) {
      return (
        <div className="space-y-6">
          {adminBar}
          {personalHeader}
          <div className="bg-white border border-stone-200 rounded-lg p-10 text-center max-w-2xl mx-auto">
            <p className="text-base text-stone-600">Loading requests...</p>
          </div>
        </div>
      );
    }
    return (
      <div className="space-y-6">
        {adminBar}
        {personalHeader}
        <div className="bg-white border border-stone-200 rounded-lg p-10 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-stone-900">
            {ownerCustomer ? 'No Requests Sent Yet' : 'Register to See Your Requests'}
          </h2>
          <p className="mt-2 text-base text-stone-600">
            {ownerCustomer
              ? 'Once you send an item request, all shopkeeper answers and distances will appear here.'
              : 'Save your name, phone number, and Kohat area first so we can open your personal page.'}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {ownerCustomer ? (
              <button
                type="button"
                onClick={onGoToRequest}
                className="min-h-[52px] px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg cursor-pointer"
              >
                Send Your First Request
              </button>
            ) : (
              <>
                {onGoToRegister && (
                  <button
                    type="button"
                    onClick={onGoToRegister}
                    className="min-h-[52px] px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg cursor-pointer"
                  >
                    Go to Register
                  </button>
                )}
                <button
                  type="button"
                  onClick={onGoToRequest}
                  className="min-h-[52px] px-6 py-3 bg-white border border-stone-300 text-stone-900 font-semibold rounded-lg hover:bg-stone-50 cursor-pointer"
                >
                  Send Request
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  const requestResponses = sortResponsesByProximity(
    responses.filter((r) => r.requestId === activeRequest.id),
    activeRequest.locationCode
  );
  const acceptedResponse = requestResponses.find((r) => r.accepted) ?? null;

  const step2Done = activeRequest.status === 'approved' || activeRequest.status === 'matched';
  const step3Done = requestResponses.length > 0;
  const step4Done = activeRequest.status === 'matched' && acceptedResponse !== null;

  return (
    <div className="space-y-6">
      {adminBar}
      {personalHeader}

      {requests.length > 1 && (
        <div className="bg-white border border-stone-200 rounded-lg p-4">
          <label htmlFor="track-pick" className="block text-sm font-semibold text-stone-700 mb-2">
            Choose Request to Check:
          </label>
          <select
            id="track-pick"
            value={activeRequest.id}
            onChange={(e) => onSelectRequest(e.target.value)}
            className="w-full h-12 px-4 text-base font-medium text-stone-900 bg-[#F7F6F2] border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-700"
          >
            {requests.map((req) => {
              const count = responses.filter((r) => r.requestId === req.id).length;
              return (
                <option key={req.id} value={req.id}>
                  {req.id} — {req.description.slice(0, 60)} ({count} {count === 1 ? 'reply' : 'replies'})
                </option>
              );
            })}
          </select>
        </div>
      )}

      <section className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row gap-6 items-start pb-6 border-b border-stone-200">
          <ItemPhoto
            src={activeRequest.imageUrl}
            alt={activeRequest.description}
            className="w-full sm:w-44 h-44 shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-stone-500">
              <span className="font-mono font-semibold text-stone-800">{activeRequest.id}</span>
              <span className="mx-2">·</span>
              <span>
                Quantity: <strong className="text-stone-900 tabular-nums">{activeRequest.quantity}</strong>
              </span>
              <span className="mx-2">·</span>
              <span>{getPublicAreaLabel(activeRequest.locationCode)}</span>
            </p>
            <h2 className="mt-2 text-xl sm:text-2xl font-bold text-stone-900">
              {activeRequest.description}
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Asked by {activeRequest.customerName}
            </p>
          </div>
        </div>

        {activeRequest.status === 'rejected' ? (
          <div className="mt-6 p-5 rounded-lg bg-red-50 border border-red-300 flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-red-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-red-950">Admin could not send this request</p>
              <p className="text-sm text-red-900 mt-1">{activeRequest.adminNote}</p>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="py-2">
              <div className="flex items-center gap-2 text-sm font-bold text-stone-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                1. Sent
              </div>
              <p className="text-sm text-stone-600 mt-1">Received</p>
            </div>

            <div className="py-2">
              <div className="flex items-center gap-2 text-sm font-bold text-stone-900">
                {step2Done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                ) : (
                  <Clock className="w-5 h-5 text-amber-600 shrink-0" />
                )}
                2. Admin Check
              </div>
              <p className="text-sm text-stone-600 mt-1">
                {step2Done ? 'Sent to shops' : 'Checking now'}
              </p>
            </div>

            <div className="py-2">
              <div className="flex items-center gap-2 text-sm font-bold text-stone-900">
                {step3Done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                ) : (
                  <Clock className="w-5 h-5 text-stone-400 shrink-0" />
                )}
                3. Shop Replies
              </div>
              <p className="text-sm text-stone-600 mt-1 tabular-nums">
                {requestResponses.length} {requestResponses.length === 1 ? 'reply' : 'replies'}
              </p>
            </div>

            <div className="py-2">
              <div className="flex items-center gap-2 text-sm font-bold text-stone-900">
                <CheckCircle2 className={`w-5 h-5 shrink-0 ${step4Done ? 'text-emerald-700' : 'text-stone-300'}`} />
                4. Call Shop
              </div>
              <p className="text-sm text-stone-600 mt-1">
                {step4Done ? 'Connected' : 'Pick a shop below'}
              </p>
            </div>
          </div>
        )}
      </section>

      {acceptedResponse && (
        <section className="bg-emerald-800 text-white rounded-lg p-6 sm:p-8">
          <p className="text-sm font-semibold text-emerald-200">Shop Picked · Call Each Other Directly</p>
          <h2 className="mt-1 text-2xl font-bold">
            {acceptedResponse.shopName} — {acceptedResponse.price}
          </h2>
          <p className="mt-1 text-base text-emerald-100">
            Ready in {acceptedResponse.readyTime} at {getPublicAreaLabel(acceptedResponse.locationCode)} ({formatDistanceLabel(acceptedResponse.distanceKm)}). Phone:{' '}
            <span className="font-mono font-bold">{acceptedResponse.shopPhone}</span>
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`tel:${acceptedResponse.shopPhone}`}
              className="min-h-[52px] px-6 py-3 bg-white text-emerald-950 hover:bg-emerald-50 font-bold rounded-lg inline-flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call {acceptedResponse.shopName}
            </a>
            <a
              href={`https://wa.me/${cleanPhoneForWa(acceptedResponse.shopPhone)}?text=${encodeURIComponent(
                `Hello ${acceptedResponse.shopName}, I accepted your offer for ${activeRequest.description} (${acceptedResponse.price}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[52px] px-6 py-3 bg-emerald-950 text-white hover:bg-black font-semibold rounded-lg inline-flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Shop
            </a>
          </div>
        </section>
      )}

      <section className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8">
        <div className="pb-4 border-b border-stone-200">
          <h2 className="text-xl font-bold text-stone-900">
            Shopkeeper Answers ({requestResponses.length})
          </h2>
          <p className="text-sm text-stone-600 mt-1">
            Shops nearer to you are shown first with approximate distance in km.
          </p>
        </div>

        {requestResponses.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-base font-semibold text-stone-900">No shop replies yet</p>
            <p className="mt-1 text-sm text-stone-600">
              {activeRequest.status === 'pending_admin'
                ? 'Admin is checking your request first.'
                : 'Your request is in the WhatsApp group. Replies show up here automatically.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-stone-200">
            {requestResponses.map((resp, idx) => {
              const proximityText = getProximityMessage(
                activeRequest.locationCode,
                resp.locationCode,
                idx === 0
              );
              return (
                <div
                  key={resp.id}
                  className={`py-6 first:pt-5 last:pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${
                    resp.accepted ? 'bg-emerald-50/70 -mx-6 sm:-mx-8 px-6 sm:px-8' : ''
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="text-sm text-stone-600">
                      <strong className={idx === 0 ? 'text-emerald-800' : 'text-stone-800'}>
                        {proximityText}
                      </strong>
                      <span className="mx-2">·</span>
                      <span className="font-mono font-medium text-stone-800 tabular-nums">
                        {formatDistanceLabel(resp.distanceKm)}
                      </span>
                      <span className="mx-2">·</span>
                      <span>{getPublicAreaLabel(resp.locationCode)}</span>
                    </div>

                    <h3 className="text-lg font-bold text-stone-900">{resp.shopName}</h3>

                    <p className="text-base text-stone-700">&ldquo;{resp.answerNote}&rdquo;</p>

                    <p className="text-sm text-stone-700 pt-1">
                      <strong className={resp.hasItem ? 'text-emerald-800' : 'text-amber-800'}>
                        {resp.hasItem ? 'In Stock' : 'Similar Item'}
                      </strong>
                      <span className="mx-2 text-stone-400">·</span>
                      <span>
                        Price: <strong className="font-mono text-stone-900">{resp.price}</strong>
                      </span>
                      <span className="mx-2 text-stone-400">·</span>
                      <span>
                        Ready in: <strong className="text-stone-900">{resp.readyTime}</strong>
                      </span>
                    </p>
                  </div>

                  <div className="shrink-0">
                    {resp.accepted ? (
                      <span className="inline-flex items-center gap-2 text-base font-bold text-emerald-800">
                        <CheckCircle2 className="w-5 h-5" />
                        Chosen
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAcceptResponse(activeRequest.id, resp.id)}
                        className="w-full sm:w-auto min-h-[50px] px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Accept This Shop
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
