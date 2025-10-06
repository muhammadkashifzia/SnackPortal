import React from 'react';
import Image from 'next/image';
export default function About() {
  return (
    <div className="bg-[#FAF8F4] text-gray-800 pb-[150px]">
      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center pt-[103px] pb-[266px]"
        style={{ backgroundImage: `url('/assets/images/banner-bg.png')` }}
      >
        <div className="container  mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 h-full  text-white gap-10 ">
            {/* Text Content */}
            <div className="space-y-6 px-[16px]">
              <p className="max-w-[635px] text-lg leading-relaxed font-[500] font-noto">
                あのスナックの、あのママに救われた夜があった。
                旅先でふらっと入ったスナックで、あのアットホームな空間が最高だった。
              </p>
              <p className="max-w-[635px] text-lg leading-relaxed font-[500] font-modak">“日本の古き良きスナック文化を盛り上げたい”</p>
              <p className="max-w-[635px] text-lg leading-relaxed font-[500] font-fugaz">
                スナックサファリは、
                スナック文化の存続を目的に立ち上がったサービスです
              </p>
              <p className="max-w-[635px] text-lg leading-relaxed font-[500] font-fugaz">
                みなさまがいつまでも元気に楽しく笑う夜を、
                生み出すキッカケに少しばかりなれたら...と思います。
              </p>
            </div>

            {/* White Box */}
            <div className="flex flex-row items-start justify-end space-x-[32px] md:space-x-[64px] px-[16px]">
              <div className="w-[90%] md:w-[464px] h-[240px] sm:h-[464px] bg-white rounded-md shadow-md"></div>
              <div className="max-w-[5%] md:max-w-[32px] text-[22px] md:text-[32px] text-white mt-[-31px] font-[800]">
                <p>スナックに行こう</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Introduction Section */}
      <div className="pt-[62px] pb-[65px] bg-white container  mx-auto px-[16px] text-center rounded-[10px] mt-[-100px] z-[9999] relative">
        <div className="relative mb-[26px]">
          <button className="bg-[#B900B3] text-white px-4 py-[20px] rounded-[10px] text-[16px] w-full max-w-[230px] mx-auto h-[64px] font-bold ">
            なにができるの？
          </button>
          <div className="absolute -bottom-[13px] md:-bottom-[13px] -translate-y-1/2 left-1/2 transform -translate-x-1/2 text-white text-2xl">
            <Image
              src="/assets/svg/icon_polygon.svg"
              alt="Polygon"
              width={20}
              height={10}
            />
          </div>
        </div>
        <div>
          <Image
            src="/assets/svg/logo.svg"
            alt="スナックサファリ"
            className="mb-[64px] w-full max-w-[230px] mx-auto"
            width={230}
            height={82}
          />
        </div>
        <div className="max-w-2xl mx-auto mb-[72px]">
          <p className="mb-[30px] text-[#1E1C1C] font-bold text-[15px]">
            今日スナックに行こう。
            <br /> ママに会いに行こう。
          </p>
          <p className="mb-[30px] text-[#1E1C1C] font-bold text-[15px]">
            スナックサファリで探してみよう。
            <br /> 気になるスナックに行ってみよう。
          </p>
          <p className="text-[#1E1C1C] font-bold text-[15px]">
            スナックサファリは、
            <br /> スナックがもっと好きになるスナックポータルサイトです。
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[16px] max-w-[1076px] mx-auto">
          {Array(6)
            .fill()
            .map((_, i) => (
              <div
                key={i}
                className="bg-[#F9F9F9] p-[32px] rounded-[10px] shadow"
              >
                <h3 className="text-[#B900B3] font-bold text-[16px] mb-[16px]">
                  ボトルキープが記録できる
                </h3>
                <div className="w-[198px] h-[129px] mx-auto bg-white rounded-[100%] mb-[16px]"></div>
                <p className="text-sm">
                お好みのエリアや現在地から検索が可能
                </p>
              </div>
            ))}
        </div>
      </div>

      {/* Repeating Section */}
      <div className="pt-[62px] pb-[56px] bg-white container  mx-auto px-[16px] text-center mt-[65px] rounded-[10px] ">
        <div className="relative mb-[26px]">
          <button className="bg-[#B900B3] text-white px-4 py-[20px] rounded-[10px] text-[16px] w-full max-w-[230px] mx-auto h-[64px] font-bold ">
            なにができるの？
          </button>
          <div className="absolute -bottom-[13px] md:-bottom-[13px] -translate-y-1/2 left-1/2 transform -translate-x-1/2 text-white text-2xl">
            <Image
              src="/assets/svg/icon_polygon.svg"
              alt="Polygon"
              width={20}
              height={10}
            />
          </div>
        </div>
        <div>
          <Image
            src="/assets/svg/logo.svg"
            alt="スナックサファリ"
            className="mb-[64px] w-full max-w-[230px] mx-auto"
            width={230}
            height={82}
          />
        </div>
        <div className="max-w-2xl mx-auto mb-[72px]">
          <p className="mb-[30px] text-[#1E1C1C] font-bold text-[15px]">
            今日スナックに行こう。
            <br /> ママに会いに行こう。
          </p>
          <p className="mb-[30px] text-[#1E1C1C] font-bold text-[15px]">
            スナックサファリで探してみよう。
            <br /> 気になるスナックに行ってみよう。
          </p>
          <p className="text-[#1E1C1C] font-bold text-[15px]">
            スナックサファリは、
            <br /> スナックがもっと好きになるスナックポータルサイトです。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[16px] max-w-[1076px] mx-auto">
          {Array(6)
            .fill()
            .map((_, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-[10px] shadow-md">
                <h3 className="text-[#1E1C1C] font-bold text-[16px] mb-[16px]">
                  ボトルキープが記録できる
                </h3>
                <div className="w-[198px] h-[129px] mx-auto bg-gray-200 rounded-[100%] mb-4"></div>
                <p className="text-[14px] font-normal text-[#1E1C1C]">
                  説明テキストがここに表示されます
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
