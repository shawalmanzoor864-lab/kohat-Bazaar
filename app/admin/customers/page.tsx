'use client';

import { useRouter } from 'next/navigation';
import { AdminCustomersPage } from '../../../src/components/AdminCustomersPage.tsx';
import { useStore } from '../../../src/context/StoreContext.tsx';

export default function AdminCustomersRoute() {
  const router = useRouter();
  const { customers, requests, responses, loading } = useStore();

  return (
    <AdminCustomersPage
      customers={customers}
      requests={requests}
      responses={responses}
      loading={loading}
      onBackToAdmin={() => router.push('/admin')}
      onOpenCustomerPage={(customerId) =>
        router.push(`/customer/${encodeURIComponent(customerId)}?view=admin`)
      }
    />
  );
}
