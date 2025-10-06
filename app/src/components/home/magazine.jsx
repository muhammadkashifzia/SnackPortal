'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay } from 'swiper/modules';
import MagazineSkeletonCard from '@/components/shimmer/magazineCardSkeleton';

export default function Magazine() {
  const [loading, setLoading] = useState(true);

  const magazineList = [
    {
      id: 1,
      title:
        'タイトルが入りますタイトルが入りますタイトルが入りますタイタイトルが入りますタイトルが入りますタイトルが入りますタイ',
      image: '/assets/images/magazine.png',
    },
    {
      id: 2,
      title:
        'タイトルが入りますタイトルが入りますタイトルが入りますタイタイトルが入りますタイトルが入りますタイトルが入りますタイ',
      image: '/assets/images/magazine.png',
    },
    {
      id: 3,
      title:
        'タイトルが入りますタイトルが入りますタイトルが入りますタイタイトルが入りますタイトルが入りますタイトルが入りますタイ',
      image: '/assets/images/magazine.png',
    },
    {
      id: 4,
      title:
        'タイトルが入りますタイトルが入りますタイトルが入りますタイタイトルが入りますタイトルが入りますタイトルが入りますタイ',
      image: '/assets/images/magazine.png',
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main>
      <div className="justify-between flex items-end mb-[21px] md:mb-[28px] px-[16px] md:px-0">
        <div>
          <h2 className="text-[40px] md:text-[74px] font-[400] text-[#B900B3] font-modak">
            Magazine
          </h2>
          <div className="flex items-center gap-[8px] md:gap-[12px]">
            <span className="text-lg border-b-2 border-[#B900B3] pb-1 h-[1px] w-[32px] md:w-[64px]" />
            <span className="text-[#B900B3] font-medium md:font-bold text-[15px] md:text-[20px]">
              スナックマガジン
            </span>
          </div>
        </div>
        <div className="flex-col items-end hidden md:inline-flex">
          <Link
            href="#"
            className="text-[#B900B3] hover:underline font-semibold whitespace-nowrap"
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
      <div className="relative flex flex-col md:flex-row items-end gap-[32px] md:gap-[15px] overflow-x-hidden px-0 md:px-0 justify-between">
        <div className="hidden md:contents w-[142px] h-[139px]">
          <Image
            src="/assets/svg/icon_illust.svg"
            className="w-[142px]"
            width={142}
            height={139}
            alt="Illustration of goods"
          />
        </div>
        <div className="pl-[16px] md:pl-0 w-full md:w-[85%]">
          {loading ? (
            <div className="flex gap-4  pr-[16px] md:pr-[0px]">
              {[...Array(3)].map((_, idx) => (
                <MagazineSkeletonCard key={idx} />
              ))}
            </div>
          ) : (
            <Swiper
              spaceBetween={10}
              slidesPerView={3}
              navigation={false}
              pagination={false}
              modules={[Autoplay]}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              breakpoints={{
                1500: { slidesPerView: 3 },
                1280: { slidesPerView: 3.5 },
                1023: { slidesPerView: 2.5 },
                768: { slidesPerView: 2.5 },
                500: { slidesPerView: 2.5 },
                475: { slidesPerView: 1.6 },
                320: { slidesPerView: 1.2 },
              }}
            >
              {magazineList.map((item) => (
                <SwiperSlide key={item.id}>
                  <Link href={`/magazine/${item.id}`}>
                    <div className="rounded-[10px] pr-[16px] w-full relative h-[267px]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-[267px] object-cover rounded-xl"
                        width={142}
                        height={267}
                      />
                      <div className="py-[16px] px-[20px] bg-[#B900B3] rounded-[10px] absolute bottom-[16px] right-0 w-[96%] ml-auto">
                        <p className="text-white text-[14px] font-bold leading-[20px] line-clamp-2">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      </div>
      <div className="w-full flex md:hidden max-w-[265px] mx-auto mt-[32px]">
        <Link
          href="#"
          className="text-[#B900B3] text-[12px] font-medium hover:underline whitespace-nowrap py-[15px] flex w-full justify-center bg-[#B900B30A] rounded-[7px]"
        >
          もっとみる →
        </Link>
      </div>
    </main>
  );
}
