'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ByArea from './modals/byArea';
import Features from './modals/features';
import FindMom from './modals/findMom';

export default function Banner() {
  const tabs = [
    'キーワードから探す',
    'エリアから探す',
    '特徴から探す',
    'ママを探す',
  ];
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpen2, setIsModalOpen2] = useState(false);
  const [isModalOpen3, setIsModalOpen3] = useState(false);
  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (tab === 'エリアから探す') {
      setIsModalOpen(true);
    } else {
      setIsModalOpen(false);
    }
    if (tab === '特徴から探す') {
      setIsModalOpen2(true);
    } else {
      setIsModalOpen2(false);
    }
    if (tab === 'ママを探す') {
      setIsModalOpen3(true);
    } else {
      setIsModalOpen3(false);
    }
  };

  const getPlaceholder = () => {
    switch (activeTab) {
      case '特徴から探す':
        return '特徴を入力（例: カラオケ, ダンス）';
      case 'ママを探す':
        return 'ママの名前または特徴で検索';
      default:
        return '今夜どこ行く？（例: エリア・店名・キーワード）';
    }
  };

  const areaRegions = [
    {
      label: '北海道・東北',
      prefectures: [
        '北海道',
        '青森県',
        '岩手県',
        '宮城県',
        '秋田県',
        '山形県',
        '福島県',
      ],
    },
    {
      label: '関東',
      prefectures: [
        '茨城県',
        '栃木県',
        '群馬県',
        '埼玉県',
        '千葉県',
        '東京都',
        '神奈川県',
      ],
    },
    {
      label: '北陸・甲信越',
      prefectures: ['新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県'],
    },
    {
      label: '東海',
      prefectures: ['岐阜県', '静岡県', '愛知県', '三重県'],
    },
    {
      label: '近畿',
      prefectures: [
        '滋賀県',
        '京都府',
        '大阪府',
        '兵庫県',
        '奈良県',
        '和歌山県',
      ],
    },
  ];

  const featureFilters = [
    '全席禁煙',
    '英語OK',
    '日曜営業',
    '駐車場あり',
    '貸切可',
    'クレカ可',
    '電子決済可',
  ];
  const findMomFilters = [
    'お笑いママ',
    '歌うまママ',
    'ギャルママ',
    '恋バナ好きママ',
    '20代ママ',
    'パリピママ',
    '豪快ママ',
    'おっとりママ',
    '世話焼きママ',
  ];

  return (
    <>
      {/* エリア Modal */}
      {isModalOpen && <ByArea areaRegions={areaRegions} setIsModalOpen={setIsModalOpen} isModalOpen={isModalOpen} />}

      {/* 特徴 Modal */}
      {isModalOpen2 && <Features featureFilters={featureFilters} setIsModalOpen2={setIsModalOpen2} isModalOpen2={isModalOpen2} />}

      {/* 特徴 Modal */}
      {isModalOpen3 && <FindMom findMomFilters={findMomFilters} setIsModalOpen3={setIsModalOpen3} isModalOpen3={isModalOpen3} />}

      {/* Banner */}
      <div
        className="h-full md:h-screen bg-cover bg-center flex flex-col justify-center items-center text-white relative py-[160px]  md:py-[221px] -mt-[100px]"
        style={{ backgroundImage: "url('/assets/images/banner-bg.png')" }}
      >
        <div className="w-full max-w-[100%] md:max-w-[752px] mx-auto px-[16px]">
          {/* Title and Logo */}
          <div className="text-center mb-6">
            <div className="mb-[36px] md:mb-[30px]">
              <p className="font-[700] text-[16px] md:text-[18px]">
                今夜のスナック店が見つかる
              </p>
              <p className="font-[700] text-[16px] md:text-[18px]">
                日本最大級のスナック検索サイト
              </p>
            </div>
            <Image
              src="/assets/svg/logo.svg"
              alt="スナックサファリ"
              className="mb-[95px] md:mb-[77px] w-full max-w-[270px] mx-auto"
              width={270}
              height={95}
            />
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap mb-6 text-sm md:text-base relative">
            {tabs.map((tab, index) => (
              <div key={tab} className="relative w-[25%] md:w-[25%]">
                <button
                  onClick={() => handleTabClick(tab)}
                  className={`
                    px-[5px] xs:px-[12px] md:px-[20px] py-[14px] text-[10px] md:text-[14px] font-bold transition border-2 border-white cursor-pointer w-full relative h-full
                    ${index === 0 ? 'rounded-l-[10px]' : ''}
                    ${index === tabs.length - 1 ? 'rounded-r-[10px]' : ''}
                    ${
                      activeTab === tab
                        ? 'bg-white text-[#B900B3] shadow'
                        : 'bg-transparent bg-opacity-20 text-white border border-white backdrop-blur-md'
                    }
                  `}
                >
                  {tab}
                </button>
                {activeTab === tab && (
                  <div className="absolute bottom-[-20%]  md:bottom-[-23%]  -translate-y-1/2 left-1/2 transform -translate-x-1/2 text-white text-2xl">
                    <Image
                      src="/assets/svg/icon_arrow_fill.svg"
                      alt="IconArrowFill"
                      width={20}
                      height={8}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Search Input */}
          {activeTab === 'キーワードから探す' && (
            <div className="w-full">
              <div className="flex bg-white rounded-[10px] overflow-hidden shadow-lg">
                <input
                  type="text"
                  placeholder={getPlaceholder()}
                  className="flex-1 px-[16px] md:py-[20px] text-gray-700 focus:outline-none h-[64px]"
                />
                <button className="text-[15px] bg-[#B900B3] text-white py-[19px] px-[12px] md:px-[26px] md:py-[22px] font-semibold hover:bg-pink-600 transition gap-[4px] flex items-center cursor-pointer h-[64px]">
                  検索{' '}
                  <Image
                    src="/assets/svg/icon_search_filter.svg"
                    alt="search"
                    width={14}
                    height={14}
                  />
                </button>
              </div>
            </div>
          )}
          <button className="text-white mt-[24px] rounded-[5px] border border-white w-full flex gap-[8px] items-center justify-center py-[16px] text-[14px] font-bold h-[52px] md:hidden">
            <Image
              src="/assets/svg/icon_been_sp.svg"
              alt="search"
              width={14}
              height={14}
              className="w-[14px] h-[14px]"
            />
            現在地から探す
          </button>
        </div>

        {/* Scroll hint */}
        <Link href="#your-section-id">
          <div className="absolute bottom-0 text-sm text-white opacity-70 animate-bounce cursor-pointer left-1/2 transform -translate-x-1/2 ">
            <div className="flex flex-col gap-[4px] justify-between items-center">
              <span>scroll</span>
              <span className="h-[64px] w-[1px] inline-block bg-white"></span>
            </div>
          </div>
        </Link>
      </div>
    </>
  );
}
