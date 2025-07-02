"use client"
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { navItems } from '@/data/dashboard/sidebar';
import { NavItem } from '@/types/dashboard/sidebar';




const Sidebar = ({collapsed}:{collapsed: boolean}) => {
  const pathname = usePathname();

  return (
    <aside className={`lg:block hidden self-start bg-white/10 p-4 whitespace-nowrap rounded-xl border border-gray-700 transition-all duration-500 ease-in-out sticky top-0 ${collapsed ? 'w-[90px]' : 'w-[230px]'}`}>
      <nav className="flex flex-col items-start gap-2 mx-auto w-full text-left">
        {navItems.map(({name, path, image}: NavItem) => (
          <Link
            key={name}
            href={path}
            title={collapsed ? name : ''}
            className={`flex items-center self-stretch gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium 
              ${pathname === path ? 'bg-[var(--primary)]/30 hover:bg-[var(--primary)]/20' : 'text-[var(--grey)] hover:text-white/70 hover:bg-[var(--primary)]/10'}`}
          >
          <Image src={image} alt={name} width={20} height={20}  className='object-contain shrink-0 self-center w-5 aspect-square'/>
            <span className={`grow shrink w-full transition-all duration-500 ease-in-out ${collapsed ? 'opacity-0' : 'opacity-100'}`}>{name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
