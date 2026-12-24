'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RegisterPage } from '../src/components/RegisterPage.tsx';
import { useStore } from '../src/context/StoreContext.tsx';

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currentCustomer, saveCustomer } = useStore();

  useEffect(() => {
    const legacyPage = searchParams.get('page');
    const requestId = searchParams.get('requestId');
    if (legacyPage === 'respond') {
      router.replace(requestId ? `/respond?requestId=${encodeURIComponent(requestId)}` : '/respond');
    } else if (legacyPage === 'track' || legacyPage === 'progress') {
      router.replace(requestId ? `/progress?requestId=${encodeURIComponent(requestId)}` : '/progress');
    } else if (legacyPage === 'request') {
      router.replace('/request');
    } else if (legacyPage === 'admin') {
      router.replace('/admin');
    }
  }, [searchParams, router]);

  return (
    <RegisterPage
      currentCustomer={currentCustomer}
      onSaveCustomer={saveCustomer}
      onGoToRequest={() => router.push('/request')}
      onOpenPersonalPage={(id) => router.push(`/customer/${encodeURIComponent(id)}`)}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="bg-white border border-stone-200 rounded-lg p-10 text-center text-stone-600">Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}
