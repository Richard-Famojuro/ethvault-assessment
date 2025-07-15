import { legalLinks, socialLinks } from "@/data/dashboard/footer";
import Image from "next/image";
import ethereum from  '@/assets/dashboard/lend/defilord.png'

const Footer: React.FC = () => {
  return (
    <footer className="w-full lg:p-5 p-4 border-t border-gray-800 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 w-full mx-auto">
        {/* Social Icons */}
        <div className="flex gap-4">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-white bg-white/10 hover:bg-gray-900 border border-gray-700 transition-colors"
            >
              <Icon className="text-lg" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
            <p className="text-[var(--grey)] transition-colors md:text-sm text-xs">Built on Ethereum:</p>
            <Image
              src={ethereum}
              alt="Ethereum"
              width={16}
              height={16}
              className="object-contain shrink-0 lg:w-6 w-6 aspect-square cursor-pointer"
            />
        </div>

        {/* Legal Links */}
        <div className="flex flex-wrap justify-center gap-6 md:text-sm text-xs">
          {legalLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-[var(--grey)] hover:text-[var(--primary)] transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
