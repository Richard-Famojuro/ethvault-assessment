
import { useWaitlistStore } from '@/store/waitlistStore';
import React from 'react'

const Overlay = () => {
       const { waitlistOpen, togglewaitlist } = useWaitlistStore();
  return (
    <>
    {waitlistOpen && <div className='fixed inset-0 z-30 flex items-center justify-center bg-[var(--background)]/50 backdrop-blur-md' onClick={togglewaitlist}></div>}
    </>
  )
}

export default Overlay