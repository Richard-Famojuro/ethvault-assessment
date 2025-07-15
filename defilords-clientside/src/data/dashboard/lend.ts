import usdt from '@/assets/dashboard/lend/usdt.png'
import btc from '@/assets/dashboard/lend/btcc.png'
import eth from '@/assets/dashboard/lend/eth.png'
import sol from '@/assets/dashboard/lend/sol.png'
import fdusd from '@/assets/dashboard/lend/fdusd.png'
import eurc from '@/assets/dashboard/lend/eurc.png'
import dai from '@/assets/dashboard/lend/dai.png'
import deth from '@/assets/dashboard/lend/eths.png'
import defilord from '@/assets/dashboard/lend/defilord.png'
import { LendTypes } from '@/types/dashboard/lend'

export const lendData: LendTypes[] = [
  {
    collateralAsset: {
      name: 'Defilord Prime',
      symbol: 'USDT',
      icon: usdt,
    },
    debtAsset: {
      name: 'Defilord Prime',
      symbol: 'DETH',
      icon: defilord,
    },
    supplyApy: {
      base: '7',
      boosted: 'yes',
    },
    fixedApy: '10.05',
    liquidationLTV: '90',
    totalSupply: {
      amount: '100000',
      name: 'Defilord Prime',
      value: '2,139.44',
    },
    date: "2026-06-26T06:59:38.703Z",
    moreInfo: {
        title: 'Defilord Prime Pool',
        subtitle: 'Defilord Prime (USDT)',
        underlyingTVL: '$138.41 Million',
        description: 'Defilord Prime is a staking product within the Defilord ecosystem, designed to offer a stable yield on USDT.',
        network: 'Ethereum Network',
        whatYouGet: {
            PT: '1 PT Defilord Prime (USDT) is equal to 1 USDT at maturity.',
            YT: '1 YT Defilord Prime (USDT) gives the yield of 1 USDT until maturity.',
        },
        depositWithdraw: {
            deposit: 'Defilord Router only supports DEX swapping',
            withdraw: 'Defilord Router only supports DEX swapping',
        },
        audit: {
            initiatedBy: 'Defilord Team',
            integrationAuditedBy: 'Defilord Team',
        }
        },
        comingSoon: "No"
  },
    {
    collateralAsset: {
      name: 'Ethereum Vault',
      symbol: 'ETH',
      icon: eth,
    },
    debtAsset: {
       name: 'Defilord Prime',
      symbol: 'DETH',
      icon: defilord,
    },
    supplyApy: {
      base: '4.2',
      boosted: 'yes',
    },
    fixedApy: '9.9',
    liquidationLTV: '88',
    totalSupply: {
      amount: '181500',
      name: 'Defilord Prime',
      value: '2,139.44',
    },
    date: "2025-10-19T00:50:01.519Z",
      moreInfo: {
        title: 'Defilord Prime Pool',
        subtitle: 'Defilord Prime (USDT)',
        underlyingTVL: '$138.41 Million',
        description: 'Defilord Prime is a staking product within the Defilord ecosystem, designed to offer a stable yield on USDT.',
        network: 'Ethereum Network',
        whatYouGet: {
            PT: '1 PT Defilord Prime (USDT) is equal to 1 USDT at maturity.',
            YT: '1 YT Defilord Prime (USDT) gives the yield of 1 USDT until maturity.',
        },
        depositWithdraw: {
            deposit: 'Defilord Router only supports DEX swapping',
            withdraw: 'Defilord Router only supports DEX swapping',
        },
        audit: {
            initiatedBy: 'Defilord Team',
            integrationAuditedBy: 'Defilord Team',
        }
        },
        comingSoon: "No"
  },
    {
    collateralAsset: {
      name: 'DAI Vault',
      symbol: 'DAI',
      icon: dai,
    },
    debtAsset: {
       name: 'Defilord Prime',
      symbol: 'DETH',
      icon: defilord,
    },
    supplyApy: {
      base: '5.3',
      boosted: 'yes',
    },
    fixedApy: '9.5',
    liquidationLTV: '91',
    totalSupply: {
      amount: '111400',
      name: 'Defilord Prime',
      value: '2,139.44',
    },
    date: "2025-10-19T00:50:01.519Z",
      moreInfo: {
        title: 'Defilord Prime Pool',
        subtitle: 'Defilord Prime (USDT)',
        underlyingTVL: '$138.41 Million',
        description: 'Defilord Prime is a staking product within the Defilord ecosystem, designed to offer a stable yield on USDT.',
        network: 'Ethereum Network',
        whatYouGet: {
            PT: '1 PT Defilord Prime (USDT) is equal to 1 USDT at maturity.',
            YT: '1 YT Defilord Prime (USDT) gives the yield of 1 USDT until maturity.',
        },
        depositWithdraw: {
            deposit: 'Defilord Router only supports DEX swapping',
            withdraw: 'Defilord Router only supports DEX swapping',
        },
        audit: {
            initiatedBy: 'Defilord Team',
            integrationAuditedBy: 'Defilord Team',
        }
        },
        comingSoon: "Yes"
  },
  {
    collateralAsset: {
      name: 'Bitcoin Reserve',
      symbol: 'BTC',
      icon: btc,
    },
    debtAsset: {
       name: 'Defilord Prime',
      symbol: 'DETH',
      icon: defilord,
    },
    supplyApy: {
      base: '3.5',
      boosted: 'no',
    },
    fixedApy: '2.1',
    liquidationLTV: '85',
    totalSupply: {
      amount: '125000',
      name: 'Defilord Prime',
      value: '2,139.44',
    },
    date: "2025-10-19T00:50:01.519Z",
      moreInfo: {
        title: 'Defilord Prime Pool',
        subtitle: 'Defilord Prime (USDT)',
        underlyingTVL: '$138.41 Million',
        description: 'Defilord Prime is a staking product within the Defilord ecosystem, designed to offer a stable yield on USDT.',
        network: 'Ethereum Network',
        whatYouGet: {
            PT: '1 PT Defilord Prime (USDT) is equal to 1 USDT at maturity.',
            YT: '1 YT Defilord Prime (USDT) gives the yield of 1 USDT until maturity.',
        },
        depositWithdraw: {
            deposit: 'Defilord Router only supports DEX swapping',
            withdraw: 'Defilord Router only supports DEX swapping',
        },
        audit: {
            initiatedBy: 'Defilord Team',
            integrationAuditedBy: 'Defilord Team',
        }
        },
        comingSoon: "Yes"
  },
  {
    collateralAsset: {
      name: 'Solana Pool',
      symbol: 'SOL',
      icon: sol,
    },
    debtAsset: {
       name: 'Defilord Prime',
      symbol: 'DETH',
      icon: defilord,
    },
    supplyApy: {
      base: '6.1',
      boosted: 'no',
    },
    fixedApy: '11.4',
    liquidationLTV: '87',
    totalSupply: {
      amount: '12300',
      name: 'Defilord Prime',
      value: '2,139.44',
    },
    date: "2025-10-19T00:50:01.519Z",
      moreInfo: {
        title: 'Defilord Prime Pool',
        subtitle: 'Defilord Prime (USDT)',
        underlyingTVL: '$138.41 Million',
        description: 'Defilord Prime is a staking product within the Defilord ecosystem, designed to offer a stable yield on USDT.',
        network: 'Ethereum Network',
        whatYouGet: {
            PT: '1 PT Defilord Prime (USDT) is equal to 1 USDT at maturity.',
            YT: '1 YT Defilord Prime (USDT) gives the yield of 1 USDT until maturity.',
        },
        depositWithdraw: {
            deposit: 'Defilord Router only supports DEX swapping',
            withdraw: 'Defilord Router only supports DEX swapping',
        },
        audit: {
            initiatedBy: 'Defilord Team',
            integrationAuditedBy: 'Defilord Team',
        }
        },
        comingSoon: "Yes"
  },
  {
    collateralAsset: {
      name: 'Euro Coin',
      symbol: 'EURC',
      icon: eurc,
    },
    debtAsset: {
       name: 'Defilord Prime',
      symbol: 'DETH',
      icon: defilord,
    },
    supplyApy: {
      base: '4.9',
      boosted: 'no',
    },
    fixedApy: '7.2',
    liquidationLTV: '89',
    totalSupply: {
      amount: '17600',
      name: 'Defilord Prime',
      value: '2,139.44',
    },
    date: "2025-10-19T00:50:01.519Z",
      moreInfo: {
        title: 'Defilord Prime Pool',
        subtitle: 'Defilord Prime (USDT)',
        underlyingTVL: '$138.41 Million',
        description: 'Defilord Prime is a staking product within the Defilord ecosystem, designed to offer a stable yield on USDT.',
        network: 'Ethereum Network',
        whatYouGet: {
            PT: '1 PT Defilord Prime (USDT) is equal to 1 USDT at maturity.',
            YT: '1 YT Defilord Prime (USDT) gives the yield of 1 USDT until maturity.',
        },
        depositWithdraw: {
            deposit: 'Defilord Router only supports DEX swapping',
            withdraw: 'Defilord Router only supports DEX swapping',
        },
        audit: {
            initiatedBy: 'Defilord Team',
            integrationAuditedBy: 'Defilord Team',
        }
        },
        comingSoon: "Yes"
  }
]
