import LendTokenPage from "@/components/dashboard/lending/LendToken";

export default async function Page({ params }: { params: { token: string } }) {
  return <LendTokenPage token={params.token} />;
}
