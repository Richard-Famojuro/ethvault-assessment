import { NavItem } from "@/types/dashboard/sidebar";
import lend from '@/assets/sidebar/lend.png'
import borrow from '@/assets/sidebar/borrow.png'
import edu from '@/assets/sidebar/edu.png'
import chess from '@/assets/sidebar/chess.png'
import portfolio from '@/assets/sidebar/portfolio.png'


export const navItems: NavItem[] = [
  { name: 'Lend', path: '/lend', image: lend },
  { name: 'Borrow', path: '/borrow', image: borrow },
  { name: 'Education', path: '/education', image: edu },
  { name: 'Strategy', path: '/strategy', image: chess },
  { name: 'Portfolio', path: '/portfolio', image: portfolio },
];
