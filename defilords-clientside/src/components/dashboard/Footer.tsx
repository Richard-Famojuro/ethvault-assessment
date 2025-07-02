import { legalLinks, socialLinks } from "@/data/dashboard/footer";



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

        {/* Legal Links */}
        <div className="flex flex-wrap justify-center gap-6 md:text-sm text-xs text-gray-600 dark:text-gray-400">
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
