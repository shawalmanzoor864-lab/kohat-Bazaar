'use client';

import { Suspense, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { TrackProgressPage } from '../../../src/components/TrackProgressPage.tsx';
import { useStore } from '../../../src/context/StoreContext.tsx';
import type {
  CustomerProfile,
  ItemRequest,
  ShopResponse,
} from '../../../src/shared/locations.ts';

function CustomerPersonalContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const customerId = decodeURIComponent(String(params?.id ?? ''));
  const selectedRequestId = searchParams.get('requestId');
  const isAdminView = searchParams.get('view') === 'admin';

  const { customers, requests, responses, loading, acceptResponse } = useStore();

  const [fallbackData, setFallbackData] = useState<{
    customer: CustomerProfile;
    requests: ItemRequest[];
    responses: ShopResponse[];
  } | null>(null);
  const [fallbackLoading, setFallbackLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const liveCustomer = customers.find((c) => c.id === customerId) ?? null;

  useEffect(() => {
    if (!customerId || liveCustomer || loading) return;
    let active = true;
    setFallbackLoading(true);
    setNotFound(false);

    fetch(`/api/customers/${encodeURIComponent(customerId)}`)
      .then(async (res) => {
        if (!res.ok) {
          if (active) setNotFound(true);
          return;
        }
        const data = await res.json();
        if (active) {
          setFallbackData(data);
        }
      })
      .catch(() => {
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setFallbackLoading(false);
      });

    return () => {
      active = false;
    };
  }, [customerId, liveCustomer, loading]);

  const ownerCustomer = liveCustomer ?? fallbackData?.customer ?? null;
  const scopedRequests = liveCustomer
    ? requests.filter((r) => r.customerId === liveCustomer.id)
    : fallbackData?.requests ?? [];
  const scopedIds = new Set(scopedRequests.map((r) => r.id));
  const scopedResponses = liveCustomer
    ? responses.filter((r) => scopedIds.has(r.requestId))
    : fallbackData?.responses ?? [];

  if (!ownerCustomer && notFound) {
    return (
      <div className="bg-white border border-stone-200 rounded-lg p-10 text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-stone-900">Customer Page Not Found</h1>
        <p className="mt-2 text-base text-stone-600">
          This personal account link does not exist. Please register first or check the link from Admin.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="min-h-[48px] px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg cursor-pointer"
          >
            Go to Register
          </button>
          {isAdminView && (
            <button
              type="button"
              onClick={() => router.push('/admin')}
              className="min-h-[48px] px-6 py-2.5 bg-white border border-stone-300 text-stone-900 font-semibold rounded-lg hover:bg-stone-50 cursor-pointer"
            >
              Back to Admin
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <TrackProgressPage
      requests={scopedRequests}
      responses={scopedResponses}
      selectedRequestId={selectedRequestId}
      loading={loading || fallbackLoading}
      ownerCustomer={ownerCustomer}
      isAdminView={isAdminView}
      onBackToAdmin={() => router.push('/admin')}
      onGoToRegister={() => router.push('/')}
      onSelectRequest={(reqId) => {
        const suffix = isAdminView ? '&view=admin' : '';
        router.replace(
          `/customer/${encodeURIComponent(customerId)}?requestId=${encodeURIComponent(reqId)}${suffix}`
        );
      }}
      onAcceptResponse={acceptResponse}
      onGoToRequest={() => router.push('/request')}
    />
  );
}

export default function CustomerPersonalRoute() {
  return (
    <Suspense
      fallback={
        <div className="bg-white border border-stone-200 rounded-lg p-10 text-center text-stone-600">
          Loading personal page...
        </div>
      }
    >
      <CustomerPersonalContent />
    </Suspense>
  );
}
