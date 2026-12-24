'use client';

import { useRouter } from 'next/navigation';
import { AdminPage } from '../../src/components/AdminPage.tsx';
import { useStore } from '../../src/context/StoreContext.tsx';

export default function AdminRoute() {
  const router = useRouter();
  const { customers, requests, responses, approveRequest, rejectRequest } = useStore();

  return (
    <AdminPage
      customers={customers}
      requests={requests}
      responses={responses}
      onApproveRequest={approveRequest}
      onRejectRequest={rejectRequest}
      onOpenRespondLink={(reqId) => router.push(`/respond?requestId=${encodeURIComponent(reqId)}`)}
      onOpenCustomerPage={(customerId) =>
        router.push(`/customer/${encodeURIComponent(customerId)}?view=admin`)
      }
      onOpenCustomersDirectory={() => router.push('/admin/customers')}
    />
  );
}
