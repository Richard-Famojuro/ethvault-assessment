import { StaticImageData } from "next/image";


export type StrategyTypes = {
  asset: {
    name: string
    symbol: string
    icon: StaticImageData
  }
  totalSupplyApy: string
  totalSupplyUSD: string
  totalBorrowApy: string
  totalBorrowUSD: string
  liquidationLTV: string
  fixedSupplyAPY: {
    base: string
    boosted?: string
  }
  fixedBorrowAPY: {
    base: string
    boosted?: string
  }
}
