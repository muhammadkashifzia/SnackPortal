import Banner from "@/components/home/banner";
import Goods from '@/components/home/goods';
import Magazine from '@/components/home/magazine';
import Recommend from '@/components/home/recommend';
import NewOpen from '@/components/home/newOpen';
import Prefecture from '@/components/prefecture/prefecture';
import News from '@/components/news/news';
import SnackBarList from '@/components/snackbarList';
import SnackBarListSp from '@/components/snackbarListSp';
import CarBanner from '@/components/home/cardBanner';
import Image from 'next/image';

export default function Home() {
  return (
    <main>
      <Banner />
      <div
        id="your-section-id"
        className="w-full max-w-[1272px] mx-auto pt-[40px] pb-[32px] md:pb-[0px] md:pt-[32px] px-[16px] md:px-[16px]"
      >
        <CarBanner />
      </div>
      <div className="container mx-auto pt-0 md:pt-[72px] grid grid-cols-1 md:grid-cols-1 lg:grid-cols-4 gap-0 md:gap-[40px] px-[0px] md:px-[16px]">
        <div className="lg:col-span-3 space-y-[56px] md:space-y-[72px] mb-[48px] md:mb-[100px]">
          <Recommend />
          <NewOpen />
          <Magazine />
          <Goods />
        </div>
        <div className="lg:col-span-1 space-y-[75px] mb-[72px] ">
          <div className="bg-white pt-[32px] pb-[24px] md:py-[32px] px-[16px] md:px-[24px] rounded-[0px] md:rounded-[10px] shadow relative mt-[10px] md:mt-[35px]">
            <div className="md:mt-[-50px] justify-between md:justify-center flex items-end mb-[21px] md:mb-[28px] px-0">
              <div className="">
                <h2 className="text-[40px] md:text-[56px] font-normal text-center text-[#B900B3]  mb-[0px] leading-[50px] font-modak">
                  News
                </h2>
                <div className="flex items-center justify-center gap-[8px] md:gap-[12px]">
                  <span className="text-lg border-b-2 border-[#B900B3] pb-1 h-[1px] w-[32px] md:w-[64px] inline-block md:hidden"></span>
                  <span className="text-[16px] text-center text-[#B900B3] font-[700]">
                    お知らせ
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
            <News />
          </div>

          <div className="bg-transparent md:bg-white py-0 md:py-[32px] px-0 md:px-[24px] rounded-[0px] md:rounded-[10px] md:shadow relative mt-0 md:mt-[35px]">
            <div className="md:mt-[-50px] justify-between md:justify-center flex items-end mb-[21px] md:mb-[28px] px-[16px] md:px-[0px]">
              <div>
                <h2 className="text-[40px] md:text-[56px] font-normal text-left md:text-center text-[#B900B3]  mb-[0px] leading-[50px] font-modak">
                  Ranking
                </h2>
                <div className="flex items-center justify-center gap-[8px] md:gap-[12px]">
                  <span className="text-lg border-b-2 border-[#B900B3] pb-1 h-[1px] w-[32px] md:w-[64px] inline-block md:hidden"></span>
                  <span className="text-[16px] text-center text-[#B900B3] font-[700]">
                    全国スナック アクセスランキング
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
            <div className="hidden md:block">
              <SnackBarList />
            </div>
            <div className="block md:hidden">
              <SnackBarListSp />
            </div>
          </div>

          <div className="bg-white p-4 rounded-[0px] md:rounded-[10px] shadow">
            <div className="mt-0 md:mt-[-35px] mb-[28px]">
              <h2 className="text-[40px] md:text-[56px] font-normal text-center text-[#B900B3]  mb-[0px] leading-[50px] font-modak">
                Special
              </h2>
              <h3 className="text-[16px] text-center text-[#B900B3] mb-[24px] font-[700]">
                特別企画
              </h3>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-[16px] md:px-[16px] mb-[72px] md:mb-[120px]">
        <Prefecture />
      </div>
    </main>
  );
}
