import Image from 'next/image';
import usdt from '@/assets/dashboard/lend/usdt.png'
import eth from '@/assets/dashboard/lend/eth.png'
import fire from '@/assets/dashboard/strategy/fire.png'
import graph from '@/assets/dashboard/strategy/graph.png'

const highlights = [
  {
    title: 'Top Earning Vault This Week',
    badge: fire,
    name: 'Defilord Prime (USDT)',
    amount: '$1.2M',
    boosted: '12.5',
    logo: usdt,
    color: '#2A95A1',
  },
  {
    title: 'Most Popular Strategy',
    badge: graph,
    name: 'ETH Momentum Strategy',
    amount: '$980K',
    boosted: '9.8',
    logo: eth,
    color: '#4318D1',
  },
];

const VaultCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {highlights.map((item, index) => (
        <div
          key={index}
          style={{ borderColor: `${item.color}B3` }}
          className="group flex flex-col justify-between p-6 rounded-2xl border backdrop-blur-xl bg-gradient-to-br from-white/10 via-black/10 to-black/20 shadow-[0_0_40px_-10px] shadow-black transition-all duration-300 relative hover:scale-[1.02] hover:bg-white/15 cursor-pointer"
        >
          {/* Gradient flare */}
          <div
            style={{
              background: `linear-gradient(120deg, ${item.color}40, transparent)`,
            }}
            className="absolute inset-0 z-0 pointer-events-none rounded-2xl"
          />

          {/* Badge + Title */}
          <div className="z-10 flex items-center justify-between w-full mb-4">
            <Image 
              src={item.badge}
              alt={item.title}
              className="object-contain size-10 aspect-square bg-white/5 px-2 py-1 rounded-full shadow-sm"
              />
            <p className="text-xs tracking-wide">{item.title}</p>
          </div>

          {/* Logo */}
          <div className="z-10 flex items-center justify-center mb-4">
            <Image
              src={item.logo}
              alt={item.name}
              width={48}
              height={48}
              className="object-contain size-12 aspect-square rounded-full bg-white/10 p-1 border border-white/20"
            />
          </div>

          {/* Product Info */}
          <div className="z-10 text-center space-y-1">
            <p className="text-sm text-[var(--grey)]">{item.name}</p>
            <h2 className="text-white text-lg font-semibold tracking-tight">
              {item.amount}
              <span className="text-[var(--greens)] text-sm ml-2">({item.boosted}%)</span>
            </h2>
          </div>
        </div>
      ))}
    </div>
  );
}

export default VaultCards;

