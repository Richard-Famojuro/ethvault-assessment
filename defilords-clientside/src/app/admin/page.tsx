
import AdminVaultActions from '@/components/admin/AdminVaultActions';
import AdminUserDeposits from '@/components/admin/AdminUserDeposits';
import AdminWithdrawFromStrategyVault from '@/components/admin/AdminWithdrawFromStrategyVault';

export default function AdminPage() {
  return (
    <div className="space-y-8 p-4">
      <AdminVaultActions />
      <AdminWithdrawFromStrategyVault />
      <AdminUserDeposits />
    </div>
  );
}
