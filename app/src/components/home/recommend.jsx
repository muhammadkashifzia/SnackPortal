'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay } from 'swiper/modules';
import RecommendedSkeletonCard from '@/components/shimmer/recommendSkeleton';
import Link from 'next/link';
export default function Recommend() {
  const [loading, setLoading] = useState(true);

  const recommendedList = [
    {
      id: 1,
      title: 'スナック りえ',
      image: '/assets/images/magazine.png',
      location: '東京都 下北沢駅',
      tags: ['20席以上', '元気ママ'],
    },
    {
      id: 2,
      title: 'バー ハナコ',
      image: '/assets/images/magazine.png',
      location: '大阪府 梅田駅',
      tags: ['カラオケあり', 'お洒落'],
    },
    {
      id: 3,
      title: 'カフェ さくら',
      image: '/assets/images/magazine.png',
      location: '京都府 祇園四条駅',
      tags: ['朝営業', '静かなお店'],
    },
    {
      id: 4,
      title: 'ラウンジ ミカ',
      image: '/assets/images/magazine.png',
      location: '福岡県 天神駅',
      tags: ['VIPルーム', 'ドリンク豊富'],
    },
    {
      id: 5,
      title: 'ラウンジ ミカ',
      image: '/assets/images/magazine.png',
      location: '福岡県 天神駅',
      tags: ['VIPルーム', 'ドリンク豊富'],
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <div className="justify-between flex items-end mb-[21px] md:mb-[28px] px-[16px] md:px-0">
        <div>
          <h2 className="text-[40px] md:text-[74px] font-[400] text-[#B900B3] font-modak">
            Recommend
          </h2>
          <div className="flex items-center gap-[8px] md:gap-[12px]">
            <span className="text-lg border-b-2 border-[#B900B3] pb-1 h-[1px] w-[32px] md:w-[64px]"></span>
            <span className="text-[#B900B3] font-medium md:font-bold text-[15px] md:text-[20px]">
              注目のスナック
            </span>
          </div>
        </div>

        <div className="flex md:hidden w-[82px] h-[80px]">
          <Image
            src="/assets/svg/icon_illust.svg"
            className="w-full h-[80px] object-cover"
            width={82}
            height={80}
            alt="Illustration of goods"
          />
        </div>
      </div>

      <div className="relative flex flex-col md:flex-row items-end gap-[32px] md:gap-[16px] overflow-x-hidden px-0 md:px-[0x] justify-between">
        <div className="hidden md:contents w-full md:w-[14%] h-[139px]">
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
            <div className="flex gap-4 pr-[16px] md:pr-[0px]">
              {[...Array(4)].map((_, idx) => (
                <RecommendedSkeletonCard key={idx} />
              ))}
            </div>
          ) : (
            <Swiper
              spaceBetween={10}
              slidesPerView={4}
              // pagination={{ clickable: true }}
              navigation={false}
              pagination={false}
              modules={[Autoplay]}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              breakpoints={{
                1500: { slidesPerView: 4 },
                1280: { slidesPerView: 3.5 },
                1023: { slidesPerView: 2.5 },
                768: { slidesPerView: 2.5 },
                500: { slidesPerView: 2.5 },
                475: { slidesPerView: 1.6 },
                320: { slidesPerView: 1.2 },
              }}
            >
              {recommendedList.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="text-center pt-3 text-[14px] text-[#1E1C1C] font-medium flex justify-center items-center gap-[15px] mb-[10px]">
                    <span className="w-[1px] h-[20px] border border-[#1E1C1C] inline-block rotate-[145deg]"></span>
                    <p>
                      <span className="text-[#B900B3] font-medium">#</span> 圧倒的昭和感
                    </p>
                    <span className="w-[1px] h-[20px] border border-[#1E1C1C] inline-block rotate-[215deg]"></span>
                  </div>
                  <div className="bg-white rounded-[10px] shadow-[0px_5px_20px_0px_#0000000A] overflow-hidden w-full">
                    <Link href={`/store/${item.id}`}>
                      <Image
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-[139px] object-cover object-top rounded-t-[12px]"
                        width={200}
                        height={180}
                      />
                    </Link>
                    <div className="px-[12px] pb-[25px] pt-[12px]">
                      <p className="text-[16px] font-bold text-[#B900B3] mb-[12px]">
                        <Link href={`/store/${item.id}`}> {item.title} </Link>
                      </p>
                      <p className="text-[12px] font-[400] text-[#1E1C1C] flex items-center mb-[15px] gap-[4px]">
                        <Image
                          src="/assets/svg/icon_place.svg"
                          className="w-[12px] h-[12px]"
                          width={12}
                          height={12}
                          alt="Location icon"
                        />
                        {item.location}
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        {item.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="bg-[#DF5CDA] text-[#ffffff] text-[12px] font-[400] px-2 py-1 rounded-[4px]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      </div>
    </div>
  );
}
