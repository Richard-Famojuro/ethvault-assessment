import { StrategyTypes } from '@/types/dashboard/strategy'
import usdt from '@/assets/dashboard/lend/usdt.png'
import btc from '@/assets/dashboard/lend/btcc.png'
import eth from '@/assets/dashboard/lend/eth.png'
import sol from '@/assets/dashboard/lend/sol.png'
import fdusd from '@/assets/dashboard/lend/fdusd.png'
import eurc from '@/assets/dashboard/lend/eurc.png'
import dai from '@/assets/dashboard/lend/dai.png'
import deth from '@/assets/dashboard/lend/eths.png'
import defilord from '@/assets/dashboard/lend/defilord.png'


export const strategyData: StrategyTypes[] = [
    {
        asset: {
        name: 'USDT',
        symbol: 'USDT',
        icon: usdt,
        },
        totalSupplyApy: '19.44M',
        totalSupplyUSD: '$19.41M',
        totalBorrowApy: '14.43M',
        totalBorrowUSD: '$14.41M',
        liquidationLTV: '0%',
        fixedSupplyAPY: {
        base: '7.27%',
        },
        fixedBorrowAPY: {
        base: '4.77%',
        },
  },
  {
    asset: {
      name: 'ETH',
      symbol: 'ETH',
      icon: eth,
    },
    totalSupplyApy: '2.38K',
    totalSupplyUSD: '$6.07M',
    totalBorrowApy: '2.13M',
    totalBorrowUSD: '$2.13M',
    liquidationLTV: '75%',
    fixedSupplyAPY: {
      base: '0.54%',
    },
    fixedBorrowAPY: {
      base: '1.94%',
    },
  },
  {
    asset: {
      name: 'DAI',
      symbol: 'DAI',
      icon: dai,
    },
    totalSupplyApy: '162.53K',
    totalSupplyUSD: '$30.31M',
    totalBorrowApy: '8.62K',
    totalBorrowUSD: '$8.62K',
    liquidationLTV: '55%',
    fixedSupplyAPY: {
      base: '3.26%',
    },
    fixedBorrowAPY: {
      base: '1.29%',
    },
  },
  {
    asset: {
      name: 'DBTC',
      symbol: 'DBTC',
      icon: btc,
    },
    totalSupplyApy: '1.44K',
    totalSupplyUSD: '$150.85M',
    totalBorrowApy: '4.28M',
    totalBorrowUSD: '$4.28M',
    liquidationLTV: '80%',
    fixedSupplyAPY: {
      base: '0.00%',
      boosted: '5.60%',
    },
    fixedBorrowAPY: {
      base: '0.17%',
    },
  },
  {
    asset: {
      name: 'DETH',
      symbol: 'DETH',
      icon: deth,
    },
    totalSupplyApy: '18.37M',
    totalSupplyUSD: '$20.83M',
    totalBorrowApy: '13.00M',
    totalBorrowUSD: '$14.74M',
    liquidationLTV: '0%',
    fixedSupplyAPY: {
      base: '6.67%',
    },
    fixedBorrowAPY: {
      base: '2.74%',
    },
  },
  {
    asset: {
      name: 'DSOL',
      symbol: 'DSOL',
      icon: sol,
    },
    totalSupplyApy: '19.44M',
    totalSupplyUSD: '$19.41M',
    totalBorrowApy: '14.43M',
    totalBorrowUSD: '$14.41M',
    liquidationLTV: '0%',
    fixedSupplyAPY: {
      base: '7.27%',
    },
    fixedBorrowAPY: {
      base: '4.77%',
    },
  },
]
