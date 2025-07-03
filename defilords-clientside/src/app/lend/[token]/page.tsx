'use client'

import dynamic from 'next/dynamic';

const ClientPage = dynamic(() => import('@/components/dashboard/lending/LendTokenPage'), { ssr: false });

export default function Page() {
  return <ClientPage />;
}
