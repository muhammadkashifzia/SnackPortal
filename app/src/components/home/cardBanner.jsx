'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function CardBanner() {
  return (
    <main>
     
      <div className="relative flex flex-col md:flex-row items-end gap-[32px] md:gap-[15px]">
        
        {/* Cards Section */}
        <div className="flex w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[12px] md:gap-[16px] w-full">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-[91px] md:h-[160px] rounded-xl bg-gray-300 w-full"
              />
            ))}
          </div>
        </div>
        
      </div>
    </main>
  );
}
