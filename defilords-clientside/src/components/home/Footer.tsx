import React from 'react';
import Link from 'next/link';
import Logo from '../Logo';
import { FaTelegram, FaTwitter, FaDiscord, FaInstagram } from "react-icons/fa";
import { footerLinks } from '@/data/home/footer';


const Footer = () => {
  return (
    <footer className="w-full  flex flex-col justify-center gap-8 mx-auto lg:px-5 px-4 pt-24">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-800 pb-8">
          <Logo />

          <div className="flex gap-5 text-[var(--grey)]">
            <Link href="">
              <FaTelegram className="lg:size-6 size-5 hover:text-[var(--primary)]" />
            </Link>
            <Link href="https://x.com/defilords_?s=21" target='_blank' rel='noreferrer' aria-label="twitter">
              <FaTwitter className="lg:size-6 size-5 hover:text-[var(--primary)]" />
            </Link>
             <Link href="https://discord.gg/Du78egbHbY" target='_blank' rel='noreferrer' aria-label="discord">
              <FaDiscord className="lg:size-6 size-5 hover:text-[var(--primary)]" />
            </Link>
            <Link href="https://www.instagram.com/defilords?igsh=cmgxNHcxOWprcXMz&utm_source=qr" target='_blank' rel='noreferrer' aria-label="instagram">
              <FaInstagram className="lg:size-6 size-5 hover:text-[var(--primary)]" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {footerLinks.map((group, index) => (
            <div key={index}>
              <span className="font-medium text-base">{group.name}</span>
              <ul className="mt-4 list-inside space-y-4">
                {group.links.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      href="#"
                      className="text-sm text-[var(--grey)] hover:text-[var(--primary)]"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-md px-6 py-3 card variant-soft mx-auto">
          <span className="text-sm text-[var(--grey)]">&copy; Defilord {new Date().getFullYear()}</span>
        </div>
    </footer>
  );
};

export default Footer;
