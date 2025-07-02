export function formatDateWithCountdown(isoDate: string) {
  const date = new Date(isoDate);
  const now = new Date();
  const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  const formatted = date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  return `${formatted} (${diffDays} days)`;
}
