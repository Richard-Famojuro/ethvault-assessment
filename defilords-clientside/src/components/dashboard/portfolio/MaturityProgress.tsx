
const MaturityProgress = ({ startDate, endDate }: { startDate: string; endDate: string }) => {
  const now = new Date().getTime();
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();
  const progress = Math.min(100, ((now - start) / (end - start)) * 100);

  return (
    <div className="bg-white/10 p-4 rounded-xl border border-gray-700">
      <h3 className="text-lg font-semibold mb-2">Maturity Progress</h3>
      <div className="w-full bg-gray-700 rounded-full h-2.5">
        <div className="bg-[var(--primary)] h-2.5 rounded-full" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-sm text-[var(--grey)] mt-2">{progress.toFixed(1)}% to maturity</p>
    </div>
  );
};

export default MaturityProgress;
