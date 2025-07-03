import LendClient from './LendClient';

export default async function Page(props: { params: Promise<{ token: string }> }) {
  const { token } = await props.params;

  return <LendClient token={token} />;
}
