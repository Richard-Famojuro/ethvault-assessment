import Logo from "../Logo"

const MobileScreen = () => {
  return (
    <div className="sm:hidden flex flex-col items-center py-10 px-4 w-full min-h-screen backdrop-blur relative">
        <div className="flex flex-col items-center">
            <div className='flex items-center gap-2'>
                <Logo />
                <span className="xl:text-2xl md:text-xl text-lg font-semibold">
                    Admin Dashboard
                </span>
            </div>
        </div>
         <p className="font-medium text-center text-sm mt-32 flex-grow">We apologize, but our dashboard is only available on desktop and laptop devices. For the best experience, please use a desktop or laptop.</p> 
        <p className="text-center text-sm font-normal text-[var(--grey)]">Need assistance? Contact us at defylordssupport@protonmail.com.</p>
    </div>
  )
}

export default MobileScreen




