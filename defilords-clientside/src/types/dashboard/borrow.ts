import { StaticImageData } from "next/image";


export interface BorrowTypes {
  collateralAsset: {
    name: string
    symbol: string
    icon: StaticImageData
  }
  debtAsset: {
    name: string
    symbol: string
    icon: StaticImageData
  }
  supplyApy: {
    base: string
    boosted: 'yes' | 'no'
  }
  borrowApy: string
  liquidationLTV: string
  totalSupply: {
    amount: string
    name: string
    value: string
  }
  date: string,
  moreInfo: {
  title: string,
  subtitle: string,
  underlyingTVL: string,
  description: string,
  network: string,
  whatYouGet: {
    PT: string,
    YT: string,
  },
  depositWithdraw: {
    deposit: string,
    withdraw: string,
  },
  audit: {
    initiatedBy: string,
    integrationAuditedBy: string,
  }
}
comingSoon: string
}
