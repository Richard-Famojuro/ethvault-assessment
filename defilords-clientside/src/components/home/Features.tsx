import { feature, features } from "@/data/home/feature";

const Features = () => {
  return (
    <section id="features" className="w-full flex flex-col justify-center gap-16 mx-auto lg:px-5 px-4 pt-24">
      <div className="flex flex-col gap-6 text-center">
        <h2 className="lg:text-4xl md:text-3xl text-2xl font-bold">
          Lending, Borrowing & Crypto High Yield Investment
        </h2>
        <p className="text-[var(--grey)] lg:text-lg md:text-base text-sm leading-relaxed mx-auto">
          Your gateway to smarter DeFi finance, earn, access, and grow with optimized strategies, seamless liquidity, and secure investments.
        </p>
      </div>

      <div className="w-full grid md:grid-cols-3 lg:gap-12 grid-cols-1 md:gap-8 gap-14">
        {features.map((feature, index) => (
          <article key={index} className="group flex flex-col md:gap-4 gap-1 text-center">
            <div className="lg:w-36 lg:h-36 w-28 h-28 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              {feature.icon}
            </div>
            <h3 className="lg:text-xl md:text-lg text-base font-bold leading-8">
              {feature.title}
            </h3>
            <p className="text-[var(--grey)] lg:text-lg md:text-base text-sm max-w-84 leading-relaxed mx-auto">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Features;



/*
   <>
      <section id="features" className="w-full flex flex-col justify-center gap-16 mx-auto lg:px-5 px-4 pt-24">
      <div className="flex flex-col gap-6 text-center">
        <h2 className="lg:text-4xl md:text-3xl text-2xl font-bold">
          Built for the future of finance
        </h2>
        <p className="text-[var(--grey)] lg:text-lg md:text-base text-sm leading-relaxed mx-auto">
          Advanced DeFi infrastructure designed for institutional-grade
          security, optimal capital efficiency, and seamless user
          experience.
        </p>
      </div>

      <div className="w-full grid md:grid-cols-3 lg:gap-12 grid-cols-1 md:gap-8 gap-14">
        {feature.map((feature, index) => (
          <article key={index} className="group flex flex-col md:gap-4 gap-1 text-center">
            <div className="lg:w-18 lg:h-18 w-16 h-16 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4318D1] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
              {feature.icon}
            </div>
            <h3 className="lg:text-xl md:text-lg text-base font-bold leading-8">
              {feature.title}
            </h3>
            <p className="text-[var(--grey)] lg:text-lg md:text-base text-sm max-w-84 leading-relaxed mx-auto">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </section>


*/