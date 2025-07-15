import { Position } from '@/types/dashboard/portfolio';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';



const SinglePositionCard = ({ tokenData }: { tokenData: Position }) => {
  const [remainingText, setRemainingText] = useState('Loading...');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const unlock = new Date(tokenData.unlockDate).getTime();
      const start = new Date(tokenData.startDate).getTime();
      const totalDuration = unlock - start;
      const elapsed = now - start;

      const percent = Math.min(100, (elapsed / totalDuration) * 100);
      setProgress(percent);

      const diff = unlock - now;
      if (diff <= 0) {
        setRemainingText('Unlocked 🎉');
        clearInterval(interval);
      } else {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        setRemainingText(`${d}d ${h}h ${m}m`);
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [tokenData]);

  return (
    <div className="bg-white/5 p-3 rounded-2xl border border-gray-700 shadow-md flex flex-col gap-4 transition hover:scale-[1.01] hover:shadow-[0_0_20px_-5px_var(--primary)] duration-300">
  {/* Header */}
  <div className="flex items-center justify-between gap-3">
    <div className="flex items-center gap-3">
      <Image
        src={tokenData.collateralAsset.icon}
        alt="Token Icon"
        width={40}
        height={40}
        className="rounded-full"
      />
      <div>
        <p className="text-xs text-[var(--grey)] leading-none">{tokenData.collateralAsset.name}</p>
        <h2 className="text-base font-semibold text-white">{tokenData.collateralAsset.symbol}++</h2>
      </div>
    </div>
    {/* Highlighted APY */}
    <div className="text-right">
      <p className="text-[10px] text-[var(--grey)]">Fixed APY</p>
      <p className="text-base text-white font-medium">{tokenData.fixedApy}%</p>
    </div>
  </div>

  {/* Yield Info */}
  <div className="flex justify-between items-center">
    <div>
      <p className="text-[10px] text-[var(--grey)]">Supply APY</p>
      <p className="text-sm text-white font-semibold">
        {tokenData.supplyApy.base}%{' '}
        {tokenData.supplyApy.boosted === 'yes' && (
          <span className="ml-2 bg-[var(--greens)]/40 py-0.5 px-1.5 text-[10px] rounded-md">Boosted</span>
        )}
      </p>
    </div>
  </div>

  {/* 🔓 Unlock Section */}
  <div className="border-t border-gray-700 pt-3 flex items-center justify-between">
    <div className="flex items-center gap-2">
      <div className="w-10 h-10">
        <CircularProgressbar
          value={progress}
          text={`${Math.floor(progress)}%`}
          styles={buildStyles({
            pathColor: '#22c55e',
            textColor: '#ffffff',
            trailColor: '#1f1f1f',
            strokeLinecap: 'round',
            textSize: '28px',
          })}
        />
      </div>
      <div>
        <p className="text-[10px] text-[var(--grey)]">Withdrawal unlocks in</p>
        <p className="text-sm font-medium text-white">{remainingText}</p>
      </div>
    </div>
    <button className="text-xs font-semibold px-3 py-1 rounded-md bg-[var(--primary)]/80 text-white hover:bg-[var(--primary)] transition">
      View Action
    </button>
  </div>
</div>
  );
};

export default SinglePositionCard;