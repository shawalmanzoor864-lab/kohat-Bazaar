'use client';

import { useRouter } from 'next/navigation';
import { RequestPage } from '../../src/components/RequestPage.tsx';
import { useStore } from '../../src/context/StoreContext.tsx';

export default function SendRequestRoute() {
  const router = useRouter();
  const { currentCustomer, loading, submitRequest } = useStore();

  return (
    <RequestPage
      currentCustomer={currentCustomer}
      loading={loading}
      onGoToRegister={() => router.push('/')}
      onGoToTrack={(reqId) => {
        if (currentCustomer) {
          router.push(`/customer/${encodeURIComponent(currentCustomer.id)}?requestId=${encodeURIComponent(reqId)}`);
        } else {
          router.push(`/progress?requestId=${encodeURIComponent(reqId)}`);
        }
      }}
      onSubmitRequest={submitRequest}
    />
  );
}
