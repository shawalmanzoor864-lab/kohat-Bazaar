'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RespondPage } from '../../src/components/RespondPage.tsx';
import { useStore } from '../../src/context/StoreContext.tsx';

function RespondContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedRequestId = searchParams.get('requestId');
  const { requests, responses, loading, submitResponse } = useStore();

  return (
    <RespondPage
      requests={requests}
      responses={responses}
      selectedRequestId={selectedRequestId}
      loading={loading}
      onSelectRequest={(reqId) => router.replace(`/respond?requestId=${encodeURIComponent(reqId)}`)}
      onSubmitResponse={submitResponse}
      onGoToTrack={(reqId) => router.push(`/progress?requestId=${encodeURIComponent(reqId)}`)}
    />
  );
}

export default function RespondRoute() {
  return (
    <Suspense fallback={<div className="bg-white border border-stone-200 rounded-lg p-10 text-center text-stone-600">Loading...</div>}>
      <RespondContent />
    </Suspense>
  );
}
