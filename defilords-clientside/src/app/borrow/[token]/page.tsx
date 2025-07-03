'use client';

import { useRouter } from 'next/navigation';


const BorrowTokenPage = async (props: { params: Promise<{ token: string }> }) => {
  const router = useRouter();
   const { token } = await props.params;

  return (
    <div>
      <h1>Borrow {token} Page</h1>
      

      <button
        onClick={() => router.back()}
        className="text-sm hover:text-[var(--primary)]"
      >
        ← Back to Borrow
      </button>

      
    </div>
  );
};

export default BorrowTokenPage;


