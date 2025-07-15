import { StaticImageData } from 'next/image';

export interface Position {
  id: string;
  collateralAsset: {
    icon: string | StaticImageData;
    name: string;
    symbol: string;
  };
  supplyApy: { base: number; boosted: 'yes' | 'no' };
  fixedApy: number;
  startDate: string;
  unlockDate: string;
}