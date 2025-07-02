'use client'


import { useMenuStore } from '@/store/menuStore';
import Sidebar from './Sidebar'
import 'aos/dist/aos.css'

export const MainWrapper = ({ children }: { children: React.ReactNode }) => {
   const { collapsed } = useMenuStore();

  return (
      <main className={`grid ${ collapsed ? 'lg:grid-cols-[90px_1fr]' : 'lg:grid-cols-[230px_1fr]'} grid-cols-1 lg:gap-6 border-t border-gray-800 lg:p-5 p-4 transition-all duration-500 ease-in-out`}>
        <Sidebar collapsed={collapsed} />
          <div className={`overflow-y-auto w-full min-w-0`}>
              <div className='w-full flex flex-col lg:gap-6 gap-4 overflow-hidden'>
                {children}
              </div>
          </div>
      </main>
  )
}