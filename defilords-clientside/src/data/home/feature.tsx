import { Feature } from "@/types/home/feature";
import Lottie from "lottie-react";
import borrow from '@/assets/home/borrow_Animation.json'
import lend from '@/assets/home/lend_Animation.json'
import invest from '@/assets/home/invest.json'
import borrowing from '@/assets/home/borrowing_Animation.json'


export const features: Feature[] = [
  {
    title: "Lend",
    description:
      "Put your crypto to work with optimized yield strategies. Earn up to 15% APY through automated lending across top DeFi protocols, secure, efficient, and hands-free.",
    icon: <Lottie animationData={lend} loop={true} className="w-32 h-32 mx-auto" />,
  },
  {
    title: "Borrow",
    description:
      "Unlock funds without selling your crypto. Borrow against your holdings with competitive rates, flexible terms, and zero liquidation surprises.",
       icon: <Lottie animationData={borrowing} loop={true} className="w-36 h-36 mx-auto" />,
  },
  {
    title: "Invest",
    description:
      "Maximize returns with high-yield DeFi strategies. Our platform intelligently allocates capital for optimal performance, backed by institutional-grade security and real-time analytics.",
    icon: <Lottie animationData={borrow} loop={true} className="w-36 h-36 mx-auto" />,
  },
];








export const feature: Feature[] = [
  {
    title: "Permissionless",
    description:
      "No KYC, no restrictions. Access global DeFi markets with complete privacy and freedom.",
    icon: (
      <svg className="lg:w-8 lg:h-8 w-7 h-7" viewBox="0 0 41 41" fill="none">
        <path
          d="M20.4461 25.2068V28.5401M10.4461 35.2068H30.4461C31.3302 35.2068 32.178 34.8556 32.8031 34.2305C33.4283 33.6054 33.7795 32.7575 33.7795 31.8735V21.8735C33.7795 20.9894 33.4283 20.1416 32.8031 19.5164C32.178 18.8913 31.3302 18.5401 30.4461 18.5401H10.4461C9.56207 18.5401 8.71422 18.8913 8.0891 19.5164C7.46398 20.1416 7.11279 20.9894 7.11279 21.8735V31.8735C7.11279 32.7575 7.46398 33.6054 8.0891 34.2305C8.71422 34.8556 9.56207 35.2068 10.4461 35.2068ZM27.1128 18.5401V11.8735C27.1128 10.1053 26.4104 8.40965 25.1602 7.15941C23.9099 5.90917 22.2142 5.20679 20.4461 5.20679C18.678 5.20679 16.9823 5.90917 15.7321 7.15941C14.4818 8.40965 13.7795 10.1053 13.7795 11.8735V18.5401H27.1128Z"
          stroke="black"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Capital Efficient",
    description:
      "Advanced algorithms maximize your capital utilization while minimizing risk exposure.",
    icon: (
      <svg className="lg:w-8 lg:h-8 w-7 h-7" viewBox="0 0 41 41" fill="none">
        <path
          d="M22.1128 16.8735V5.20679L7.11279 23.5401H18.7795V35.2068L33.7795 16.8735H22.1128Z"
          stroke="black"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Battle Tested",
    description:
      "Audited by top security firms with proven track record and $50M+ insurance coverage.",
    icon: (
      <svg className="lg:w-8 lg:h-8 w-7 h-7" viewBox="0 0 41 41" fill="none">
        <path
          d="M15.4463 20.2067L18.7796 23.5401L25.4463 16.8734M34.8096 10.1801C29.5398 10.4599 24.3742 8.63776 20.4463 5.1134C16.5184 8.63776 11.3528 10.4599 6.08296 10.1801C5.65885 11.8219 5.44492 13.511 5.4463 15.2067C5.4463 24.5251 11.8196 32.3567 20.4463 34.5767C29.073 32.3567 35.4463 24.5267 35.4463 15.2067C35.4463 13.4701 35.2246 11.7867 34.8096 10.1801Z"
          stroke="black"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];
