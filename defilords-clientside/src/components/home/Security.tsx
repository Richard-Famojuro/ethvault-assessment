import React from "react";

interface SecurityFeature {
  icon: string;
  title: string;
  desc: string;
}

const Security = () => {
  const securityFeatures: SecurityFeature[] = [
    {
      icon: "shield-check",
      title: "Smart Contract Audits",
      desc: "Comprehensive audits by Consensys Diligence, Trail of Bits, and other leading security firms.",
    },
    {
      icon: "lock-closed",
      title: "Insurance Coverage",
      desc: "$50M+ insurance coverage protecting user funds against smart contract risks and exploits.",
    },
    {
      icon: "eye",
      title: "Real-time Monitoring",
      desc: "24/7 monitoring systems with automated risk management and emergency response protocols.",
    },
  ];

  const renderIcon = (icon: string) => {
    switch (icon) {
      case "shield-check":
        return (
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            className="w-8 h-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        );
      case "lock-closed":
        return (
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            className="w-8 h-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        );
      case "eye":
        return (
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            className="w-8 h-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
        );
      default:
        return null;
    }
  };



  return (
      <section id="security" className="w-full flex flex-col justify-center gap-16 mx-auto lg:px-5 px-4 pt-24">
      <div className="flex flex-col gap-6 text-center">
        <h2 className="lg:text-4xl md:text-3xl text-2xl font-bold">
           Security first approach
        </h2>
        <p className="text-[var(--grey)] lg:text-lg md:text-base text-sm leading-relaxed mx-auto">
           Built with institutional-grade security standards and audited by leading blockchain security firms.
        </p>
      </div>

        <div className="w-full grid md:grid-cols-3 lg:gap-12 grid-cols-1 md:gap-5 gap-12">
                {securityFeatures.map((feature, index) => (
                  <article key={index} className="group flex flex-col md:gap-4 gap-1 text-center transition-all duration-300 ease-in-out rounded-xl bg-white/10 border border-gray-700 py-8 px-4">
                    <div className="flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 w-16 h-16 rounded-2xl bg-gradient-to-r from-[var(--primary)] to-[var(--magenta)]">
                       {renderIcon(feature.icon)}
                    </div>
                    <h3 className="lg:text-xl md:text-lg text-base font-bold leading-8">
                      {feature.title}
                    </h3>
                    <p className="text-[var(--grey)] lg:text-lg md:text-base text-sm max-w-84 leading-relaxed mx-auto">
                       {feature.desc}
                    </p>
                  </article>
                ))}
              </div>

    </section>
  );
};

export default Security;