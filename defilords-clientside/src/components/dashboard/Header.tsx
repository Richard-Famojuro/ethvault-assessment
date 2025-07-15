"use client";

import React, { useEffect} from "react";
import Logo from "../Logo";
import Button from "../Button";
import Image from "next/image";
import ethereum from "@/assets/dashboard/header/eth.png";
import { useMenuStore } from "@/store/menuStore";
import { navItems } from "@/data/dashboard/sidebar";
import { NavItem } from "@/types/dashboard/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdOutlineClose } from "react-icons/md";
import { HiMenu } from "react-icons/hi";
import { useMetaMask } from "@/hooks/useMetamask";
import { useLendStore } from "@/store/LendStore";




const Header = () => {
 const pathname = usePathname();
  const { openMenu, toggleMenu, closeMenu } = useMenuStore();
  const { setModalOpen} = useLendStore();
  const { account, balance, connectWallet, disconnectWallet } = useMetaMask();

 

  // Disable scroll when menu opens
  useEffect(() => {
    const body = document.querySelector("body");
    if (openMenu) {
      body!.style.overflow = "hidden";
    } else {
      body!.style.overflowY = "scroll";
      body!.style.overflowX = "hidden";
    }
  }, [openMenu]);

 

  return (
    <header className="w-full lg:p-5 p-4 z-10 relative">
      <nav className="w-full flex flex-wrap justify-between items-center relative">
        <div className="relative z-20 w-full flex justify-between lg:w-max md:px-0">
          <Logo />
          <div
            className="relative flex items-center justify-start lg:hidden cursor-pointer"
            onClick={toggleMenu}
          >
            {openMenu ? (
              <MdOutlineClose className="h-5 w-5" />
            ) : (
              <HiMenu className="h-5 w-5" />
            )}
          </div>
        </div>

        <div
          aria-hidden="true"
          className={`fixed z-10 inset-0 h-screen w-screen bg-white/70 backdrop-blur-2xl origin-bottom scale-y-0 transition duration-500 ${
            openMenu && "origin-top scale-y-100"
          } lg:hidden dark:bg-gray-900/70`}
        ></div>

        <div
          className={`flex-col z-20 flex-wrap gap-6 p-6 rounded-2xl border border-gray-100 bg-white shadow-2xl shadow-gray-600/10 justify-end w-full opacity-0 translate-y-1 absolute top-full left-0 transition-all duration-300 scale-95 origin-top 
            lg:relative lg:scale-100 lg:flex lg:flex-row lg:items-center lg:gap-0 lg:p-0 lg:bg-transparent lg:w-7/12 lg:visible lg:opacity-100 lg:border-none
            ${openMenu && "scale-100 opacity-100 lg:translate-y-0"} lg:shadow-none dark:lg:bg-inherit dark:bg-gray-800 dark:border-gray-700 ${
            openMenu ? "block mt-4" : "hidden"
          } dark:shadow-none`}
        >
          <div className="lg:hidden w-full">
            <div className="tracking-wide font-medium lg:text-sm flex-col flex lg:flex-row gap-4">
              {navItems.map(({ name, path, image }: NavItem) => (
                <Link
                  key={name}
                  href={path}
                  onClick={closeMenu}
                  className={`flex items-center self-stretch gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium
                    ${
                      pathname === path
                        ? "bg-[var(--primary)]/30 hover:bg-[var(--primary)]/20"
                        : "text-[var(--grey)] hover:text-white/70 hover:bg-[var(--primary)]/10"
                    }`}
                >
                  <Image
                    src={image}
                    alt={name}
                    width={20}
                    height={20}
                    className="object-contain shrink-0 self-center w-5 aspect-square"
                  />
                  <span className="grow shrink w-full">{name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:w-auto w-full flex items-center lg:gap-4 gap-3 lg:mt-0 mt-16">
             <Button
              type="button"
              className={`${pathname !== "/lend" && "hidden"} "bg-[var(--primary)]/30 hover:bg-[var(--primary)]/20" : "text-[var(--grey)] hover:text-white/70 hover:bg-[var(--primary)]/10"} lg:basis-auto basis-1/2 flex items-center gap-2 bg-white/10 whitespace-nowrap hover:bg-gray-900 border-gray-700`}
               onClick={() => setModalOpen(true)}
            >
              <Image
                src={ethereum}
                alt="Ethereum"
                width={16}
                height={16}
                className="object-contain shrink-0 self-start lg:w-5 w-4 aspect-square"
              />
              <span className="text-center">Simulate Earning</span>
            </Button>

             <div className="relative group lg:basis-auto w-full basis-1/2">
                <Button
                    type="button"
                    onClick={account ? disconnectWallet : connectWallet}
                    className={`border-gray-700 lg:w-auto w-full ${
                    account
                        ? 'bg-white/10 hover:bg-gray-900'
                        : 'bg-[var(--primary)]/80 hover:bg-[var(--primary)]/70'
                    }`}
                >
                    {account
                    ? `${account.slice(0, 6)}... • ${balance} ETH`
                    : 'Connect Wallet'}
                </Button>

                {account && (
                    <div className="absolute left-1/2 -translate-x-1/2 mt-1 text-xs bg-[#ff4dfe] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:-translate-y-1 shadow-md z-50">
                    Disconnect
                    </div>
                )}
                </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
