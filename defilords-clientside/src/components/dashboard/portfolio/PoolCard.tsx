import { Position } from '@/types/dashboard/portfolio';
import SinglePositionCard from './SinglePositionCard';

const PoolCard = ({ positions }: { positions: Position[] }) => {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {positions.map((position) => (
        <SinglePositionCard key={position.id} tokenData={position} />
      ))}
    </div>
  );
};

export default PoolCard;



/*import Image from 'next/image';

const PoolCard = ({ tokenData }: { tokenData: any }) => {
  return (
    <div className="bg-white/10 p-4 rounded-xl border border-gray-700 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Image src={tokenData.collateralAsset.icon} alt="Token Icon" width={48} height={48} className="rounded-full" />
        <div>
          <p className="text-sm text-[var(--grey)]">{tokenData.collateralAsset.name}</p>
          <h2 className="text-xl font-semibold">{tokenData.collateralAsset.symbol}++</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-[var(--grey)]">Supply APY</p>
          <p className="text-lg font-semibold">
            {tokenData.supplyApy.base}%{' '}
            {tokenData.supplyApy.boosted === 'yes' && (
              <span className="ml-2 font-normal bg-[var(--greens)]/50 py-1 px-2 text-xs rounded-xl">Boosted</span>
            )}
          </p>
        </div>
        <div>
          <p className="text-sm text-[var(--grey)]">Fixed APY</p>
          <p className="text-lg font-semibold">{tokenData.fixedApy}%</p>
        </div>
      </div>
    </div>
  );
};

export default PoolCard;
*/