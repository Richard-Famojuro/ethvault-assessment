import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function LendLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout>
       {children}
    </DashboardLayout>
  )
}
