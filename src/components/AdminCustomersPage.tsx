'use client';

import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  MessageCircle,
  Phone,
  Search,
  Users,
} from 'lucide-react';
import {
  LOCATION_ZONES,
  getLocationByCode,
  getPublicAreaLabel,
  type CustomerProfile,
  type ItemRequest,
  type ShopResponse,
} from '../shared/locations.ts';

interface AdminCustomersPageProps {
  customers: CustomerProfile[];
  requests: ItemRequest[];
  responses: ShopResponse[];
  loading?: boolean;
  onBackToAdmin: () => void;
  onOpenCustomerPage: (customerId: string) => void;
}

function cleanPhoneForWa(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

function formatRegisteredDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function AdminCustomersPage({
  customers,
  requests,
  responses,
  loading = false,
  onBackToAdmin,
  onOpenCustomerPage,
}: AdminCustomersPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [zoneFilter, setZoneFilter] = useState('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const enrichedCustomers = useMemo(() => {
    return customers.map((cust) => {
      const custRequests = requests.filter((r) => r.customerId === cust.id);
      const custRequestIds = new Set(custRequests.map((r) => r.id));
      const custReplies = responses.filter((resp) => custRequestIds.has(resp.requestId));
      const matchedCount = custRequests.filter((r) => r.status === 'matched').length;
      const pendingCount = custRequests.filter((r) => r.status === 'pending_admin').length;
      const area = getLocationByCode(cust.locationCode);

      return {
        customer: cust,
        area,
        requestCount: custRequests.length,
        replyCount: custReplies.length,
        matchedCount,
        pendingCount,
      };
    });
  }, [customers, requests, responses]);

  const filteredCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedCustomers.filter(({ customer, area }) => {
      if (zoneFilter !== 'all' && area.zoneCode !== zoneFilter) {
        return false;
      }
      if (!q) return true;
      return (
        customer.name.toLowerCase().includes(q) ||
        customer.phone.toLowerCase().includes(q) ||
        customer.locationCode.toLowerCase().includes(q) ||
        area.name.toLowerCase().includes(q) ||
        area.zoneName.toLowerCase().includes(q) ||
        customer.id.toLowerCase().includes(q)
      );
    });
  }, [enrichedCustomers, searchQuery, zoneFilter]);

  const totalZonesCovered = useMemo(() => {
    return new Set(enrichedCustomers.map((item) => item.area.zoneCode)).size;
  }, [enrichedCustomers]);

  const customersWithRequests = useMemo(() => {
    return enrichedCustomers.filter((item) => item.requestCount > 0).length;
  }, [enrichedCustomers]);

  async function handleCopyLink(customerId: string) {
    const url = `${window.location.origin}/customer/${encodeURIComponent(customerId)}`;
    await navigator.clipboard.writeText(url);
    setCopiedId(customerId);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === customerId ? null : prev));
    }, 2500);
  }

  return (
    <div className="space-y-6">
      {/* Admin sub-navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-4">
        <button
          type="button"
          onClick={onBackToAdmin}
          className="min-h-[42px] px-4 py-2 bg-white border border-stone-300 hover:bg-stone-50 text-stone-800 text-sm font-semibold rounded-lg inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Approval Queue
        </button>
        <div
          aria-current="page"
          className="min-h-[42px] px-4 py-2 bg-stone-900 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2"
        >
          <Users className="w-4 h-4" />
          Registered Customers ({customers.length})
        </div>
      </div>

      {/* Header & Summary */}
      <section className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <p className="text-sm font-semibold text-emerald-800">Admin Directory</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-stone-900">
            All Registered Customers
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Internal numeric location codes are visible only here for Admin. Open any customer to inspect their personal page.
          </p>
        </div>

        <div className="flex items-center gap-6 shrink-0 text-sm text-stone-700 tabular-nums">
          <div>
            <p className="text-xs text-stone-500">Total Customers</p>
            <p className="text-2xl font-bold text-stone-900">{customers.length}</p>
          </div>
          <div className="h-8 w-px bg-stone-200" />
          <div>
            <p className="text-xs text-stone-500">Active</p>
            <p className="text-2xl font-bold text-emerald-800">{customersWithRequests}</p>
          </div>
          <div className="h-8 w-px bg-stone-200" />
          <div>
            <p className="text-xs text-stone-500">Zones</p>
            <p className="text-2xl font-bold text-stone-900">{totalZonesCovered}</p>
          </div>
        </div>
      </section>

      {/* Search & Zone Filter */}
      <section className="bg-white border border-stone-200 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone, Kohat area, or code (e.g. 1.1)..."
            className="w-full h-12 pl-10 pr-4 text-sm sm:text-base text-stone-900 bg-[#F7F6F2] border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-700"
          />
        </div>
        <select
          aria-label="Filter by Kohat zone"
          value={zoneFilter}
          onChange={(e) => setZoneFilter(e.target.value)}
          className="h-12 px-4 text-sm sm:text-base font-medium text-stone-900 bg-[#F7F6F2] border border-stone-300 rounded-lg focus:outline-none focus:border-emerald-700 sm:w-64 shrink-0"
        >
          <option value="all">All Kohat Zones ({customers.length})</option>
          {LOCATION_ZONES.map((zone) => {
            const count = enrichedCustomers.filter((item) => item.area.zoneCode === zone.zoneCode).length;
            return (
              <option key={zone.zoneCode} value={zone.zoneCode}>
                Zone {zone.zoneCode} · {zone.name} ({count})
              </option>
            );
          })}
        </select>
      </section>

      {/* Customer List */}
      <section className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-stone-900">
            Showing {filteredCustomers.length} of {customers.length} customers
          </h2>
          {(searchQuery || zoneFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setZoneFilter('all');
              }}
              className="text-sm font-semibold text-emerald-800 hover:underline underline-offset-4 cursor-pointer"
            >
              Clear Filter
            </button>
          )}
        </div>

        {loading && customers.length === 0 ? (
          <div className="p-10 text-center text-stone-600">Loading registered customers...</div>
        ) : filteredCustomers.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-base font-semibold text-stone-900">
              {customers.length === 0
                ? 'No customers registered yet'
                : 'No customer matched your search'}
            </p>
            <p className="mt-1 text-sm text-stone-600">
              {customers.length === 0
                ? 'When someone registers on the main page, they appear here automatically.'
                : 'Try searching by another name, phone number, area, or zone.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="hidden md:table-header-group bg-[#F7F6F2] border-b border-stone-200 text-xs font-semibold text-stone-600 uppercase tracking-wide">
                <tr>
                  <th className="py-3.5 px-6">Customer</th>
                  <th className="py-3.5 px-4">Phone</th>
                  <th className="py-3.5 px-4">Kohat Area &amp; Code</th>
                  <th className="py-3.5 px-4">Activity</th>
                  <th className="py-3.5 px-4">Joined</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {filteredCustomers.map(({ customer, area, requestCount, replyCount, matchedCount, pendingCount }) => (
                  <tr
                    key={customer.id}
                    className="flex flex-col md:table-row py-4 px-5 md:p-0 gap-3 md:gap-0 hover:bg-stone-50/70 transition-colors"
                  >
                    <td className="md:py-4 md:px-6">
                      <p className="text-base font-bold text-stone-900">{customer.name}</p>
                      <p className="text-xs font-mono text-stone-500 mt-0.5">{customer.id}</p>
                    </td>

                    <td className="md:py-4 md:px-4">
                      <p className="text-sm font-mono font-medium text-stone-900">{customer.phone}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs">
                        <a
                          href={`tel:${customer.phone}`}
                          className="text-stone-600 hover:text-stone-900 inline-flex items-center gap-1"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          Call
                        </a>
                        <a
                          href={`https://wa.me/${cleanPhoneForWa(customer.phone)}?text=${encodeURIComponent(
                            `Assalam-o-Alaikum ${customer.name}, here is your personal EasyBazaar page link: ${
                              typeof window !== 'undefined' ? window.location.origin : ''
                            }/customer/${encodeURIComponent(customer.id)}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-800 hover:text-emerald-950 font-medium inline-flex items-center gap-1"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </td>

                    <td className="md:py-4 md:px-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                          Code {customer.locationCode}
                        </span>
                        <span className="text-xs text-stone-500">Zone {area.zoneCode}</span>
                      </div>
                      <p className="text-sm text-stone-700 mt-1">
                        {getPublicAreaLabel(customer.locationCode)}
                      </p>
                    </td>

                    <td className="md:py-4 md:px-4 text-sm text-stone-700 tabular-nums">
                      <p>
                        <strong className="text-stone-900">{requestCount}</strong>{' '}
                        {requestCount === 1 ? 'request' : 'requests'} ·{' '}
                        <strong className="text-stone-900">{replyCount}</strong>{' '}
                        {replyCount === 1 ? 'reply' : 'replies'}
                      </p>
                      {(pendingCount > 0 || matchedCount > 0) && (
                        <p className="text-xs mt-0.5 text-stone-500">
                          {pendingCount > 0 ? `${pendingCount} waiting check` : ''}
                          {pendingCount > 0 && matchedCount > 0 ? ' · ' : ''}
                          {matchedCount > 0 ? `${matchedCount} matched` : ''}
                        </p>
                      )}
                    </td>

                    <td className="md:py-4 md:px-4 text-sm text-stone-600 whitespace-nowrap">
                      {formatRegisteredDate(customer.createdAt)}
                    </td>

                    <td className="md:py-4 md:px-6 md:text-right">
                      <div className="flex flex-wrap md:justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyLink(customer.id)}
                          className="min-h-[40px] px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          {copiedId === customer.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          {copiedId === customer.id ? 'Copied' : 'Copy Link'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenCustomerPage(customer.id)}
                          className="min-h-[40px] px-3.5 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold rounded-lg whitespace-nowrap cursor-pointer"
                        >
                          Open Page
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
