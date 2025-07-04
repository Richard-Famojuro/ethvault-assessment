// code for the admin section of the project use http://localhost:3000/admin
'use client';

import AdminVaultActions from '@/components/admin/AdminVaultActions';
import AdminUserDeposits from '@/components/admin/AdminUserDeposits';

export default function AdminPage() {
  return (
    <div className="flex gap-6 items-stretch">
      <AdminVaultActions />
      <AdminUserDeposits />
    </div>
  );
}
