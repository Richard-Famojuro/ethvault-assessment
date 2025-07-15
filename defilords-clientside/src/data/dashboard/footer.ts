import {
  FaXTwitter,
  FaDiscord,
  FaGithub,
} from 'react-icons/fa6';
import { FaTelegramPlane } from "react-icons/fa";
import { LegalLinks, SocialLink } from '@/types/dashboard/footer';



export const socialLinks: SocialLink[] = [
  { href: 'https://x.com/defilordsss?s=21', icon: FaXTwitter, label: 'X / Twitter' },
  { href: 'https://t.me', icon: FaTelegramPlane, label: 'Telegram' },
  { href: 'https://discord.gg/Du78egbHbY', icon: FaDiscord, label: 'Discord' },
  { href: 'https://www.instagram.com/defilords?igsh=cmgxNHcxOWprcXMz&utm_source=qr', icon: FaGithub, label: 'GitHub' },
];

export const legalLinks: LegalLinks[] = [
  { label: 'Risk Disclosure', href: '#' },
  { label: 'Docs', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Privacy Policy', href: '#' },
];

