import React from "react";

interface SolutionsFeature {
  icon: string;
  title: string;
  desc: string;
  gradient: string;
}

const Solutions = () => {
  const solutionsFeatures: SolutionsFeature[] = [
    {
      icon: "chart",
      title: "Optimized Yields",
      desc: "Earn up to 15% APY with automated yield optimization across multiple protocols and strategies.",
      gradient: "from-[#4318D1] to-[#ff4dfe]",
    },
    {
      icon: "dollar",
      title: "Smart Borrowing",
      desc: "Access liquidity without selling assets. Borrow against crypto holdings with competitive rates.",
      gradient: "from-[#ff4dfe] to-[#ffb547]",
    },
    {
      icon: "book",
      title: "Learn & Earn",
      desc: "Comprehensive education platform with rewards for completing blockchain learning paths.",
      gradient: "from-[#ffb547] to-[#4318D1]",
    },
  ];

  const renderIcon = (icon: string) => {
    switch (icon) {
      case "chart":
        return (
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            className="w-6 h-6 text-black"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            />
          </svg>
        );
      case "dollar":
        return (
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            className="w-8 h-8 text-black"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
            />
          </svg>
        );
      case "book":
        return (
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            className="w-6 h-6 text-black"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="solutions" className="relative w-full mx-auto lg:px-5 px-4 pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start gap-8">
            <h2 className="lg:text-4xl md:text-3xl text-2xl font-bold">
              Innovative lending <br />reimagined
            </h2>
            <div className="space-y-8">
              {solutionsFeatures.map((feature, index) => (
                <div key={index} className="group flex gap-4 items-start">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center transform transition-all duration-300 group-hover:scale-110`}
                  >
                    {renderIcon(feature.icon)}
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 lg:text-xl md:text-lg text-base font-bold leading-8">
                      {feature.title}
                    </h3>
                    <p className="text-[var(--grey)] lg:text-lg md:text-base text-sm leading-relaxed ">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 backdrop-blur-sm bg-gradient-to-r from-white/5 to-white/10 rounded-3xl md:p-8 p-6">
                <div className="p-6 rounded-2xl border border-solid bg-white/10 border-gray-700">
                  <div className="flex justify-between items-start mb-4"> 
                    <span className="text-sm leading-5 text-gray-400">
                      Supply APY
                    </span>
                    <span className="lg:text-xl md:text-lg text-base font-bold leading-7 text-green-500">
                      12.5%
                    </span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--magenta)]" />
                    <span className="text-white">Ethereum</span>
                  </div>
                </div>
                <div className="p-6 rounded-2xl border border-solid bg-white/10 border-white/10">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-sm leading-5 text-gray-400">
                      Borrow APY
                    </span>
                    <span className="lg:text-xl md:text-lg text-base font-bold leading-7 text-amber-300">
                      8.2%
                    </span>
                  </div>
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[var(--magenta)] to-[var(--solar)]" />
                    <span className="text-white">USDC</span>
                  </div>
                </div>
             
                <div className="p-6 rounded-2xl border border-solid bg-white/10 border-white/10">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-sm leading-5 text-gray-400">
                      Total Supplied
                    </span>
                    <span className="lg:text-xl md:text-lg text-base font-bold leading-7 text-white">
                      $125M
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10">
                    <div className="w-3/4 h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--magenta)]" />
                  </div>
                </div>
                <div className="p-6 rounded-2xl border border-solid bg-white/10 border-white/10">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm leading-5 text-gray-400">
                      Active Users
                    </span>
                    <span className="lg:text-xl md:text-lg text-base font-bold leading-7 text-white">
                      1,234
                    </span>
                  </div>
                  <div className="flex gap-2 items-center text-sm leading-5">
                    <span className="text-green-500">+5.6%</span>
                    <span className="text-gray-400">this week</span>
                  </div>
                </div>
            </div>
          </div>
        </div>
    </section>
  );
};


export default Solutions;