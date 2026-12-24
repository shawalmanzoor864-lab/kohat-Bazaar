'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  Send,
  XCircle,
  Check,
  Users,
} from 'lucide-react';
import {
  formatDistanceLabel,
  getClosestShopsForLocation,
  getLocationByCode,
  getPublicAreaLabel,
  type CustomerProfile,
  type ItemRequest,
  type ShopResponse,
} from '../shared/locations.ts';
import { ItemPhoto } from './ItemPhoto.tsx';

interface AdminPageProps {
  customers: CustomerProfile[];
  requests: ItemRequest[];
  responses: ShopResponse[];
  onApproveRequest: (requestId: string) => Promise<ItemRequest>;
  onRejectRequest: (requestId: string, reason: string) => Promise<ItemRequest>;
  onOpenRespondLink: (requestId: string) => void;
  onOpenCustomerPage: (customerId: string) => void;
  onOpenCustomersDirectory?: () => void;
}

export function AdminPage({
  customers,
  requests,
  responses,
  onApproveRequest,
  onRejectRequest,
  onOpenRespondLink,
  onOpenCustomerPage,
  onOpenCustomersDirectory,
}: AdminPageProps) {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [justApproved, setJustApproved] = useState<ItemRequest | null>(null);

  const pendingRequests = requests.filter((r) => r.status === 'pending_admin');
  const activeRequests = requests.filter((r) => r.status !== 'pending_admin');

  async function handleOneClickApprove(req: ItemRequest) {
    try {
      setBusyId(req.id);
      const updated = await onApproveRequest(req.id);
      setJustApproved(updated);
    } finally {
      setBusyId(null);
    }
  }

  async function handleReject(req: ItemRequest) {
    try {
      setBusyId(req.id);
      await onRejectRequest(req.id, 'Photo or description was not clear enough.');
    } finally {
      setBusyId(null);
    }
  }

  async function copyItemLink(req: ItemRequest) {
    const fullUrl = `${window.location.origin}/respond?requestId=${req.id}`;
    await navigator.clipboard.writeText(fullUrl);
    setCopiedId(req.id);
    setTimeout(() => setCopiedId((prev) => (prev === req.id ? null : prev)), 2500);
  }

  return (
    <div className="space-y-8">
      {onOpenCustomersDirectory && (
        <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-4">
          <div
            aria-current="page"
            className="min-h-[42px] px-4 py-2 bg-stone-900 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2"
          >
            Approval Queue ({pendingRequests.length})
          </div>
          <button
            type="button"
            onClick={onOpenCustomersDirectory}
            className="min-h-[42px] px-4 py-2 bg-white border border-stone-300 hover:bg-stone-50 text-stone-800 text-sm font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer"
          >
            <Users className="w-4 h-4 text-emerald-700" />
            Registered Customers ({customers.length})
          </button>
        </div>
      )}

      <div className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-emerald-800">Step 5 · Admin Approval</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-stone-900">
            Check requests, location codes &amp; customer accounts
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Internal numeric area codes (1.1, 1.2, 2.1...) are visible only to Admin.
          </p>
        </div>
        <div className="flex items-center gap-6 shrink-0 text-sm text-stone-700 tabular-nums">
          <div>
            <p className="text-xs text-stone-500">Waiting Check</p>
            <p className="text-2xl font-bold text-stone-900">{pendingRequests.length}</p>
          </div>
          <div className="h-8 w-px bg-stone-200" />
          <div>
            <p className="text-xs text-stone-500">Sent to WhatsApp</p>
            <p className="text-2xl font-bold text-emerald-800">
              {requests.filter((r) => r.status === 'approved' || r.status === 'matched').length}
            </p>
          </div>
          <div className="h-8 w-px bg-stone-200" />
          <div>
            <p className="text-xs text-stone-500">Customers</p>
            <p className="text-2xl font-bold text-stone-900">{customers.length}</p>
          </div>
        </div>
      </div>

      {justApproved && (
        <section className="bg-emerald-50 border border-emerald-300 rounded-lg p-6 space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-lg font-bold text-emerald-950">
                Approved! Ready for {getLocationByCode(justApproved.locationCode).whatsappChannel}
              </h2>
              <p className="text-sm text-emerald-900 mt-0.5">
                Click below to send this item link straight into the WhatsApp channel (location code stays hidden).
              </p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-white border border-emerald-200 font-mono text-xs sm:text-sm text-stone-800 whitespace-pre-wrap">
            {justApproved.whatsappMessage}
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={justApproved.whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg inline-flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Send to WhatsApp Group
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => copyItemLink(justApproved)}
              className="min-h-[48px] px-5 py-2.5 bg-white border border-stone-300 text-stone-900 font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer"
            >
              {copiedId === justApproved.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedId === justApproved.id ? 'Copied' : 'Copy Item Link'}
            </button>
            <button
              type="button"
              onClick={() => onOpenRespondLink(justApproved.id)}
              className="min-h-[48px] px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-semibold rounded-lg cursor-pointer"
            >
              Open Shop Reply Page
            </button>
          </div>
        </section>
      )}

      <section className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8">
        <h2 className="text-xl font-bold text-stone-900 pb-4 border-b border-stone-200">
          Waiting for Admin Check ({pendingRequests.length})
        </h2>

        {pendingRequests.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-base font-semibold text-stone-900">Nothing waiting right now</p>
            <p className="mt-1 text-sm text-stone-600">
              New customer requests appear here in real time.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-stone-200">
            {pendingRequests.map((req) => {
              const area = getLocationByCode(req.locationCode);
              const closestShops = getClosestShopsForLocation(req.locationCode).slice(0, 3);
              const isBusy = busyId === req.id;

              return (
                <article
                  key={req.id}
                  className="py-6 first:pt-5 last:pb-2 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-3">
                    <ItemPhoto src={req.imageUrl} alt={req.description} className="w-full h-44" />
                  </div>

                  <div className="lg:col-span-6 space-y-2.5">
                    <div className="text-sm text-stone-500">
                      <span className="font-mono font-semibold text-stone-900">{req.id}</span>
                      <span className="mx-2">·</span>
                      <span>
                        Qty: <strong className="text-stone-900 tabular-nums">{req.quantity}</strong>
                      </span>
                      <span className="mx-2">·</span>
                      <span>{getPublicAreaLabel(area.code)}</span>
                      <span className="mx-2">·</span>
                      <span className="font-mono font-semibold text-emerald-800">Code {area.code}</span>
                    </div>

                    <h3 className="text-xl font-bold text-stone-900 leading-snug">
                      {req.description}
                    </h3>

                    <p className="text-sm text-stone-700">
                      From: <strong>{req.customerName}</strong> ({req.customerPhone}) · Target:{' '}
                      <strong>{area.whatsappChannel}</strong>
                    </p>

                    <div className="pt-2 flex flex-wrap gap-3">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleOneClickApprove(req)}
                        className="min-h-[50px] px-6 py-3 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold rounded-lg inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        {isBusy ? 'Sending...' : 'Approve & Send to WhatsApp'}
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleReject(req)}
                        className="min-h-[50px] px-5 py-3 bg-white border border-stone-300 hover:bg-red-50 hover:border-red-300 text-red-700 font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer"
                      >
                        <XCircle className="w-4 h-4" />
                        Not Valid
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-3 bg-[#F7F6F2] border border-stone-200 rounded-lg p-4">
                    <p className="text-xs font-bold text-stone-900">
                      Closest Shops (Code {area.code})
                    </p>
                    <ul className="mt-2.5 space-y-2 divide-y divide-stone-200">
                      {closestShops.map((shop) => (
                        <li
                          key={shop.id}
                          className="pt-2 first:pt-0 flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-stone-900 truncate">{shop.shopName}</p>
                            <p className="font-mono text-stone-500">Code {shop.locationCode}</p>
                          </div>
                          <span className="font-mono text-emerald-800 shrink-0 tabular-nums">
                            {formatDistanceLabel(shop.distanceKm)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8">
        <div className="pb-4 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-stone-900 inline-flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-700" />
              Customer Accounts ({customers.length})
            </h2>
            <p className="text-sm text-stone-600 mt-0.5">
              Open any customer&apos;s personal page to check their requests and shop answers.
            </p>
          </div>
          {onOpenCustomersDirectory && (
            <button
              type="button"
              onClick={onOpenCustomersDirectory}
              className="min-h-[42px] px-4 py-2 bg-white border border-stone-300 hover:bg-stone-50 text-stone-900 text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Full Customer List
            </button>
          )}
        </div>

        {customers.length === 0 ? (
          <p className="py-6 text-sm text-stone-500">No customers registered yet.</p>
        ) : (
          <div className="divide-y divide-stone-200">
            {customers.map((cust) => {
              const custRequests = requests.filter((r) => r.customerId === cust.id);
              const custRequestIds = new Set(custRequests.map((r) => r.id));
              const custReplies = responses.filter((resp) => custRequestIds.has(resp.requestId));

              return (
                <div
                  key={cust.id}
                  className="py-4 first:pt-4 last:pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <p className="text-base font-bold text-stone-900">{cust.name}</p>
                      <span className="font-mono text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                        Code {cust.locationCode}
                      </span>
                    </div>
                    <p className="text-sm text-stone-600 mt-0.5">
                      <span className="font-mono">{cust.phone}</span>
                      <span className="mx-2">·</span>
                      <span>{getPublicAreaLabel(cust.locationCode)}</span>
                      <span className="mx-2">·</span>
                      <span className="tabular-nums">
                        {custRequests.length} {custRequests.length === 1 ? 'request' : 'requests'},{' '}
                        {custReplies.length} {custReplies.length === 1 ? 'reply' : 'replies'}
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenCustomerPage(cust.id)}
                    className="min-h-[44px] px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open Customer Page
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8">
        <h2 className="text-xl font-bold text-stone-900 pb-4 border-b border-stone-200">
          Already Checked ({activeRequests.length})
        </h2>

        {activeRequests.length === 0 ? (
          <p className="py-6 text-sm text-stone-500">No checked requests yet.</p>
        ) : (
          <div className="divide-y divide-stone-200">
            {activeRequests.map((req) => {
              const area = getLocationByCode(req.locationCode);
              const replyCount = responses.filter((r) => r.requestId === req.id).length;
              return (
                <div
                  key={req.id}
                  className="py-5 first:pt-4 last:pb-2 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <ItemPhoto src={req.imageUrl} alt={req.description} className="w-16 h-16 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs text-stone-500">
                        <span className="font-mono font-semibold text-stone-800">{req.id}</span>
                        <span className="mx-2">·</span>
                        <span className="font-mono font-semibold text-emerald-800">Code {area.code}</span>
                        <span className="mx-2">·</span>
                        <span>{area.whatsappChannel}</span>
                        <span className="mx-2">·</span>
                        <span className="tabular-nums">
                          {replyCount} {replyCount === 1 ? 'reply' : 'replies'}
                        </span>
                      </p>
                      <p className="font-semibold text-stone-900 truncate mt-0.5">
                        {req.description}
                      </p>
                    </div>
                  </div>

                  {req.status !== 'rejected' && (
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <a
                        href={req.whatsappShareUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => copyItemLink(req)}
                        className="min-h-[42px] px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 text-sm font-semibold rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        {copiedId === req.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copiedId === req.id ? 'Copied' : 'Copy Link'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenRespondLink(req.id)}
                        className="min-h-[42px] px-3.5 py-2 bg-white border border-stone-300 hover:bg-stone-50 text-stone-800 text-sm font-semibold rounded-lg whitespace-nowrap cursor-pointer"
                      >
                        Open Link
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
