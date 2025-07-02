"use client"
import React, { useEffect, useState } from 'react'
import Logo from '../Logo'
import { MdOutlineClose } from "react-icons/md";
import { HiMenu } from "react-icons/hi";
import { useMenuStore } from '@/store/menuStore';
import Link from 'next/link'
import { MenuItemsType } from '@/types/home/header';
import { menuData } from '@/data/home/header';




const Header = () => {
    const { openMenu, toggleMenu, closeMenu } = useMenuStore();
    const [hoveredCTA, setHoveredCTA] = useState<string | null>(null);

    // prevent scroll when profile dropdown is clicked
    useEffect(() => {
        const body = document.querySelector('body');
        if (openMenu) {
            body!.style.overflow = "hidden";
        } else {
            body!.style.overflowY = "scroll";
            body!.style.overflowX = "hidden";
        }
    }, [openMenu])

    return (
        <header className='w-full lg:p-5 p-4 z-10 relative border-b border-gray-800 '>
            <nav className='w-full flex flex-wrap justify-between items-center relative'>
                <div className="relative z-20 w-full flex justify-between lg:w-max md:px-0">
                    <Logo />
                    <div className="relative flex items-center justify-start lg:hidden cursor-pointer" onClick={toggleMenu} >
                        {openMenu ? (
                            <MdOutlineClose className={`m-auto mt-2 h-5 w-5 rounded transition duration-300`} />
                        ) : (
                            <HiMenu className={`m-auto h-5 w-5 rounded transition duration-300`} />
                        )}
                    </div>
                </div>

                <div aria-hidden="true" className={`fixed z-10 inset-0 h-screen w-screen bg-white/70 backdrop-blur-2xl origin-bottom scale-y-0 transition duration-500 ${openMenu && 'origin-top scale-y-100'} lg:hidden dark:bg-gray-900/70`}></div>
                <div className={`flex flex-col justify-end z-20 gap-6 p-6 rounded-2xl border border-gray-100 bg-white shadow-2xl shadow-gray-600/10 w-full opacity-0 translate-y-1 absolute top-full left-0 transition-all duration-300 scale-95 origin-top 
                            lg:relative lg:scale-100 lg:flex lg:flex-row lg:items-center lg:gap-0 lg:p-0 lg:bg-transparent lg:w-7/12 lg:visible lg:opacity-100 lg:border-none
                            ${openMenu && 'scale-100 opacity-100 lg:translate-y-0'} lg:shadow-none dark:lg:bg-inherit dark:bg-gray-800 dark:border-gray-700 ${openMenu ? "block lg:mt-0 mt-4" : "hidden"}
                            dark:shadow-none`}>

                    <ul className="tracking-wide lg:text-sm flex-col flex lg:flex-row lg:items-center lg:pr-10 gap-4">
                        {menuData.map(({ id, title }: MenuItemsType) => (
                            <Link
                                key={id}
                                href={`#${title}`}
                                onClick={closeMenu}
                                className={`flex items-center self-stretch gap-3 w-full px-4 py-3 text-sm transition ${title.toLowerCase() === 'home' ? 'text-[#7C3AED]' : 'lg:text-[var(--grey)] hover:text-[#7C3AED]'}`}
                            >
                                <span className="grow shrink w-full capitalize">{title}</span>
                            </Link>
                        ))}
                    </ul>
                      <Link
                        href="/lend"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={toggleMenu}
                        style={{
                            background: hoveredCTA === 'hero1'
                            ? 'linear-gradient(90deg, #4318D1 30%, #e671ac 100%)'
                            : '#4318D1',
                        }}
                        onMouseEnter={() => setHoveredCTA('hero1')}
                        onMouseLeave={() => setHoveredCTA(null)}
                        className="w-full lg:w-32 lg:p-3 p-4 text-xs text-center lg:font-normal font-medium lg:border-[var(--background)] border-white/20  rounded-lg whitespace-nowrap cursor-pointer border transition-all duration-200 shadow-md"
                        >
                        Launch App
                        </Link>

                </div>
            </nav>
        </header>
    )
}

export default Header




