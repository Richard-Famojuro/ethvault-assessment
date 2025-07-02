import Image from 'next/image';
import Link from 'next/link';

const Logo = () => {
  return (
    <Link href="/" className="flex self-start items-center space-x-2">
      <Image
        src="/logo.png" 
        alt="Company Logo"
        className='object-contain shrink-0 self-start w-10 aspect-square'
        width={40}
        height={40}
        priority
      />
      <span className="xl:text-2xl md:text-xl text-lg font-semibold">
        DefiLords
      </span>
    </Link>
  );
};

export default Logo;
