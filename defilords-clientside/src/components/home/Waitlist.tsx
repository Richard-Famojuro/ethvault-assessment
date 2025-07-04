'use client'
import { useWaitlistStore } from '@/store/waitlistStore';
import { useWaitlistServiceStore } from '@/services/useWaitlistStore';
import React, { useEffect, useState } from 'react';

const Waitlist: React.FC = () => {
  const { waitlistOpen, togglewaitlist } = useWaitlistStore();
  const [hoveredCTA, setHoveredCTA] = useState<string | null>(null);
  const { email, setEmail, submitEmail, loading, success, error} = useWaitlistServiceStore();

    
  
  // Auto-close modal after 3 seconds
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        togglewaitlist();
        setEmail('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success, togglewaitlist, setEmail]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitEmail();
  };

  return (
    <div
      className={`w-full flex flex-col gap-10 md:max-w-md max-w-[90%] mx-auto bg-white/10 p-4 rounded-xl border border-gray-700 z-40 shadow-lg fixed top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/4 transform transition-all ease-in-out duration-700 ${
        waitlistOpen ? 'scale-[1]' : 'scale-0'
      }`}
    >
      <h2 className="lg:text-xl text-lg font-semibold">Join the Waitlist</h2>

      {success ? (
        <p className="text-[var(--greens)] md:text-base text-sm">
          Thanks! You’ve been added to the waitlist. We’ve also sent over an email with more details about Defilords.
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center justify-start gap-5"
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="outline-none w-full border px-3 py-4 font-medium rounded-xl transition lg:text-sm text-xs text-[var(--grey)] focus:text-white placeholder:text-gray-400 focus:border-indigo-700 bg-white/10 whitespace-nowrap border-gray-700"
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              background:
                hoveredCTA === 'hero1'
                  ? 'linear-gradient(90deg, #4318D1 30%, #e671ac 95%)'
                  : '#4318D1',
              transform: hoveredCTA === 'hero1' ? 'translateY(-2px)' : undefined,
            }}
            onMouseEnter={() => setHoveredCTA('hero1')}
            onMouseLeave={() => setHoveredCTA(null)}
            className="md:px-8 md:py-3 px-3 py-3 flex items-center justify-center w-full cursor-pointer group rounded-xl border border-transparent lg:text-base text-sm font-semibold transition-all duration-200 shadow-lg mt-2"
          >
             {loading && (<svg role="status" className="inline mr-3 w-4 h-4 text-white animate-spin" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="#E5E7EB" />
              <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentColor" />
            </svg>)}
            {loading ? 'Submitting...' : 'Join Waitlist'}
          </button>
          {error && <p className="text-red-400 text-sm">{error}</p>}
        </form>
      )}
    </div>
  );
};

export default Waitlist;