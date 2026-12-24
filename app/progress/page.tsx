'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { TrackProgressPage } from '../../src/components/TrackProgressPage.tsx';
import { useStore } from '../../src/context/StoreContext.tsx';

function ProgressContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedRequestId = searchParams.get('requestId');
  const { currentCustomer, requests, responses, loading, acceptResponse } = useStore();

  const myRequests = currentCustomer
    ? requests.filter((r) => r.customerId === currentCustomer.id)
    : [];
  const myRequestIds = new Set(myRequests.map((r) => r.id));
  const myResponses = responses.filter((r) => myRequestIds.has(r.requestId));

  return (
    <TrackProgressPage
      requests={myRequests}
      responses={myResponses}
      selectedRequestId={selectedRequestId}
      loading={loading}
      ownerCustomer={currentCustomer}
      onGoToRegister={() => router.push('/')}
      onSelectRequest={(reqId) => router.replace(`/progress?requestId=${encodeURIComponent(reqId)}`)}
      onAcceptResponse={acceptResponse}
      onGoToRequest={() => router.push('/request')}
    />
  );
}

export default function ProgressRoute() {
  return (
    <Suspense fallback={<div className="bg-white border border-stone-200 rounded-lg p-10 text-center text-stone-600">Loading...</div>}>
      <ProgressContent />
    </Suspense>
  );
}
