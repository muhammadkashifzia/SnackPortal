'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Goods() {
  return (
    <main className="px-[16px] md:px-0">
      <div className="justify-between flex items-end mb-[21px] md:mb-[28px]">
        {/* Title and link */}
        <div>
          {/* Left character and label */}
          <h2 className="text-[40px] md:text-[74px] font-[400] text-[#B900B3] font-modak">
            Goods
          </h2>
          <div className="flex items-center gap-[8px] md:gap-[12px]">
            <span className="text-lg  border-b-2 border-[#B900B3] pb-1 h-[1px] w-[32px] md:w-[64px]"></span>
            <span className="text-[#B900B3] font-medium md:font-bold text-[15px] md:text-[20px]">
              グッズ
            </span>
          </div>
        </div>
        <div className="flex-col items-end hidden md:inline-flex">
          <Link
            href="#"
            className="text-[#B900B3] hover:underline font-semibold text-[15px] whitespace-nowrap"
          >
            一覧をみる →
          </Link>
        </div>

        <div className="block md:hidden w-[82px] h-[80px]">
          <Image
            src="/assets/svg/icon_illust.svg"
            className="w-full h-[80px] object-cover"
            width={82}
            height={80}
            alt="Illustration of goods"
          />
        </div>
      </div>
      <div className="relative flex flex-col md:flex-row items-end gap-[32px] md:gap-[15px]">
        <div className="hidden md:block w-[142px] h-[139px]">
          <Image
            src="/assets/svg/icon_illust.svg"
            className="w-[142px] h-[139px] object-cover"
            width={142}
            height={139}
            alt="Illustration of goods"
          />
        </div>
        {/* Cards Section */}
        <div className="flex w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[10px] w-full">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-[175px] md:h-[210px] rounded-[10px] bg-gray-300 w-full"
              />
            ))}
          </div>
        </div>
        <div className="w-full flex md:hidden max-w-[265px] mx-auto">
          <Link
            href="#"
            className="text-[#B900B3] text-[12px] font-medium  hover:underline  whitespace-nowrap py-[15px] flex w-full justify-center bg-[#B900B30A] rounded-[7px]"
          >
            もっとみる →
          </Link>
        </div>
      </div>
    </main>
  );
}
