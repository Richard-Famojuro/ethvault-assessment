import { lendData } from '@/data/dashboard/lend';



export const dummyNetworkData = [
  ...lendData
    .filter((item: any) =>
      ['USDT', 'BTC', 'SOL', 'ETH'].includes(item.collateralAsset.symbol)
    )
    .map((item: any) => ({
      name: item.collateralAsset.name,
      symbol:item.collateralAsset.symbol,
      amount: item.totalSupply.amount,
      boosted: item.supplyApy.boosted === 'yes' ? 1 : 0,
      logo: item.collateralAsset.icon,
      comingSoon: item.comingSoon,
      color: getColorBySymbol(item.collateralAsset.symbol),
    })),
];


// Utility function to assign colors based on token symbol
function getColorBySymbol(symbol: string): string {
  switch (symbol) {
    case 'USDT':
      return '#2A95A1';
    case 'ETH':
      return '#4318D1';
    case 'SOL':
      return '#ff4dfe';
    case 'BTC':
      return '#ffb547';  
    default:
      return '#888888';
  }
}





export const userPositions = lendData
  .filter(vault => ['USDT', 'ETH'].includes(vault.collateralAsset.symbol))
  .map((vault, index) => {
    const durationDays = 90;

    
    const offsetDays = Math.floor(Math.random() * 30);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - offsetDays);

    const unlockDate = new Date(startDate.getTime() + durationDays * 24 * 60 * 60 * 1000);

    return {
      id: `position-${index}`,
      collateralAsset: vault.collateralAsset,
      supplyApy: {
        base: parseFloat(vault.supplyApy.base),
        boosted: vault.supplyApy.boosted,
      },
      fixedApy: parseFloat(vault.fixedApy),
      startDate: startDate.toISOString(),
      unlockDate: unlockDate.toISOString(),
    };
  });




export const dummyTxData = [
  { date: '2025-06-01', action: 'Deposit', amount: '500.00' },
  { date: '2025-06-15', action: 'Withdraw', amount: '200.00' },
];



export const dummyData = {
    totalValue: '12,450.00',
    totalYield: '1,250.00',
    activePools: 3,
    claimableYield: 0.00,
  };