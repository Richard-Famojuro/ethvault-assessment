import vault from '../../assets/dashboard/howITWorks/vault.png'
import balance from '../../assets/dashboard/howITWorks/balance.png'
import piggy from '../../assets/dashboard/howITWorks/piggy.png'
import borrow from '../../assets/dashboard/howITWorks/borrow.png'
import withdraw from '@/assets/dashboard/howITWorks/withdrawal.png';
import shield from '@/assets/dashboard/howITWorks/shield.png';
import { HowItWorksStep } from '@/types/dashboard/howItWorks';



export const howItWorksSteps: HowItWorksStep[] = [
  {
    title: 'Supply',
    image: vault,
    description: 'Deposit your crypto assets to start earning passive yield and unlock borrowing power.',
  },
  {
    title: 'Borrow',
    image: borrow,
    description: 'Use your deposited assets as collateral to borrow other tokens instantly.',
  },
  {
    title: 'LTV',
    image: balance,
    description: 'Borrow within your personalized loan-to-value (LTV) limit, based on your asset mix.',
  },
  {
    title: 'Liquidation',
    image: piggy,
    description: 'If your LTV exceeds the safe threshold, your collateral may be liquidated to cover the loan.',
  },
];





export const howLendingWorksSteps: HowItWorksStep[] = [
  {
    title: 'Deposit',
    image: vault,
    description: 'Supply your crypto into the protocol to make it available for borrowers and start earning yield.',
  },
  {
    title: 'Earn',
    image: borrow,
    description: 'As borrowers use your supplied assets, you earn interest automatically, paid in real time.',
  },
  {
    title: 'Withdraw',
    image: withdraw,
    description: 'Withdraw your supplied assets at any time, along with the interest you’ve earned.',
  },
  {
    title: 'Risk',
    image: shield,
    description: 'Your funds are protected by overcollateralized loans, liquidation mechanisms, and protocol safeguards.',
  },
];
