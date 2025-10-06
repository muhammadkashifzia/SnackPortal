'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ByArea from './modals/byArea';
import Features from './modals/features';
import FindMom from './modals/findMom';
import { Heart, Edit, X } from 'lucide-react';
import Prefecture from '../prefecture/prefecture';

export default function Result() {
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

  const [searchResults, setSearchResults] = useState([
    {
      id: 1,
      name: 'スナック りえ',
      location: '東京都世田谷区',
      station: '下北沢',
      imageUrl:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nfCcZcbYuUk3nR3G8EqqcMk2nOInQ4.png',
    },
    {
      id: 2,
      name: 'スナック りえ',
      location: '東京都世田谷区',
      station: '下北沢',
      imageUrl:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nfCcZcbYuUk3nR3G8EqqcMk2nOInQ4.png',
    },
    {
      id: 3,
      name: 'スナック りえ',
      location: '東京都世田谷区',
      station: '下北沢',
      imageUrl:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nfCcZcbYuUk3nR3G8EqqcMk2nOInQ4.png',
    },
    {
      id: 4,
      name: 'スナック りえ',
      location: '東京都世田谷区',
      station: '下北沢',
      imageUrl:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nfCcZcbYuUk3nR3G8EqqcMk2nOInQ4.png',
    },
    {
      id: 5,
      name: 'スナック りえ',
      location: '東京都世田谷区',
      station: '下北沢',
      imageUrl:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nfCcZcbYuUk3nR3G8EqqcMk2nOInQ4.png',
    },
    {
      id: 6,
      name: 'スナック りえ',
      location: '東京都世田谷区',
      station: '下北沢',
      imageUrl:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nfCcZcbYuUk3nR3G8EqqcMk2nOInQ4.png',
    },
    {
      id: 7,
      name: 'スナック りえ',
      location: '東京都世田谷区',
      station: '下北沢',
      imageUrl:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nfCcZcbYuUk3nR3G8EqqcMk2nOInQ4.png',
    },
    {
      id: 8,
      name: 'スナック りえ',
      location: '東京都世田谷区',
      station: '下北沢',
      imageUrl:
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nfCcZcbYuUk3nR3G8EqqcMk2nOInQ4.png',
    },
  ]);

  // Add these state variables near your other state declarations
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3; // Showing 4 items per page (matches your grid layout)

  // Calculate total pages
  const totalPages = Math.ceil(searchResults.length / itemsPerPage);

  // Get current page items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = searchResults.slice(indexOfFirstItem, indexOfLastItem);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Generate page numbers for pagination with ellipsis
  const visiblePages = () => {
    const pages = [];
    const maxVisible = 5; // Maximum visible page numbers

    // Always show first page
    if (currentPage > 2) {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
    }

    // Show current page and nearby pages
    let start = Math.max(1, currentPage - 1);
    let end = Math.min(totalPages, currentPage + 1);

    for (let i = start; i <= end; i++) {
      if (!pages.includes(i)) pages.push(i);
    }

    // Always show last page
    if (currentPage < totalPages - 1) {
      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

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

  // Initial filter tags
  const [filterTags, setFilterTags] = useState([
    { id: 'prefecture', text: '青森県' },
    { id: 'language', text: '英語OK' },
    { id: 'skill', text: '歌うまママ' },
  ]);

  return (
    <>
      {/* エリア Modal */}
      {isModalOpen && (
        <ByArea
          areaRegions={areaRegions}
          setIsModalOpen={setIsModalOpen}
          isModalOpen={isModalOpen}
        />
      )}

      {/* 特徴 Modal */}
      {isModalOpen2 && (
        <Features
          featureFilters={featureFilters}
          setIsModalOpen2={setIsModalOpen2}
          isModalOpen2={isModalOpen2}
        />
      )}

      {/* 特徴 Modal */}
      {isModalOpen3 && (
        <FindMom
          findMomFilters={findMomFilters}
          setIsModalOpen3={setIsModalOpen3}
          isModalOpen3={isModalOpen3}
        />
      )}

      {/* Banner */}
      <div
        className="h-full  bg-cover bg-center flex flex-col justify-center items-center text-white relative pb-[24px] pt-[50px] "
        // style={{ backgroundImage: "url('/assets/images/banner-bg.png')" }}
      >
        <div className="w-full max-w-[100%] md:max-w-[752px] mx-auto px-[16px]">
          {/* Title and Logo */}

          {/* Tabs */}
          <div className="flex flex-wrap mb-6 text-sm md:text-base relative">
            {tabs.map((tab, index) => (
              <div key={tab} className="relative w-[25%] md:w-[25%]">
                <button
                  onClick={() => handleTabClick(tab)}
                  className={`
                    px-[5px] xs:px-[12px] md:px-[20px] py-[14px] text-[10px] md:text-[14px] font-bold transition border-2 border-[#B900B3] cursor-pointer w-full relative h-full
                    ${index === 0 ? 'rounded-l-[10px]' : ''}
                    ${index === tabs.length - 1 ? 'rounded-r-[10px]' : ''}
                    ${
                      activeTab === tab
                        ? 'bg-[#B900B3] text-white shadow'
                        : 'bg-transparent bg-opacity-20 text-[#B900B3] border border-[#B900B3] backdrop-blur-md'
                    }
                  `}
                >
                  {tab}
                </button>
                {activeTab === tab && (
                  <div className="absolute bottom-[-20%]  md:bottom-[-23%]  -translate-y-1/2 left-1/2 transform -translate-x-1/2 text-white text-2xl">
                    <svg
                      width="20"
                      height="8"
                      viewBox="0 0 20 8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M10 8L20 0H0L10 8Z" fill="#B900B3" />
                    </svg>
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
        </div>
      </div>
      <div className="container mx-auto px-[16px]">
        {/* Filter Tags */}
        <div className="flex flex-wrap gap-2 mb-[56px]">
          {filterTags.map((tag) => (
            <div
              key={tag.id}
              className="bg-[#9E9E9E] text-white p-[8px] rounded-md flex items-center"
            >
              <p className="text-[14px] font-[500]">{tag.text}</p>
              <button
                onClick={() => removeFilterTag(tag.id)}
                className="ml-[2px] hover:text-gray-200"
                aria-label={`Remove ${tag.text} filter`}
              >
                <X size={15} />
              </button>
            </div>
          ))}
        </div>
        <div className="mb-[24px]">
          <h2 className="text-[14px] font-normal">
            検索結果{' '}
            <span className="text-[#B900B3] text-[24px] font-bold">254</span> 件
          </h2>
        </div>
        {/* Search Results List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentItems.map((result) => (
            <div
              key={result.id}
              className="bg-white rounded-[5px] overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              {/* Flex layout for image + content - switches to column on small screens */}
              <div className="flex flex-row">
                {/* Thumbnail - full width on mobile, 1/3 on sm+ */}
                <div className="w-full sm:w-1/3 relative aspect-video">
                  <Image
                    src="/assets/images/post.png"
                    alt={result.name}
                    width={109}
                    height={109}
                    className="object-cover w-full h-full"
                  />
                </div>

                {/* Content - full width on mobile, 2/3 on sm+ */}
                <div className="w-full sm:w-2/3 p-4 flex flex-col justify-between relative">
                  {' '}
                  {/* Added relative here */}
                  <div>
                    <Link
                      href={`/snack-detail/${result.id}`}
                      className="text-[#B900B3] text-[14px] font-[900] hover:underline line-clamp-2"
                    >
                      {result.name}
                    </Link>
                    <p className="text-[#888888] mt-2 line-clamp-1 text-[12px] font-[400]">
                      {result.location}
                    </p>
                    <p className="text-[#888888] line-clamp-1 text-[12px] font-[400]">
                      最寄駅：{result.station}
                    </p>
                  </div>
                  {/* Action Buttons - now positioned absolutely */}
                  <div className="absolute top-2 right-2 flex justify-between space-x-2 items-center">
                    {' '}
                    {/* Changed positioning */}
                    <button
                      className="text-gray-300 hover:text-red-400"
                      aria-label="Add to favorites"
                    >
                      <Heart size={16} className="w-4 h-4" />{' '}
                      {/* Smaller size for absolute positioning */}
                    </button>
                    <div className="w-[1px] h-[15px] bg-[#EEEEEE]"></div>
                    <button
                      className="text-gray-300 hover:text-purple-600"
                      aria-label="Edit">
                      <Image
                        src="/assets/svg/music1.svg"
                        width={16}
                        height={16}
                        alt="edit"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center mt-8 mb-8 space-x-2">
          <button
            onClick={() => paginate(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className={`${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-[#B900B3] hover:text-[#B900B3]'}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-move-left-icon lucide-move-left"
            >
              <path d="M6 8L2 12L6 16" />
              <path d="M2 12H22" />
            </svg>
          </button>

          {visiblePages().map((number, index) =>
            number === '...' ? (
              <span key={`ellipsis-${index}`} className="text-[#B900B3]">
                ...
              </span>
            ) : (
              <button
                key={number}
                onClick={() => paginate(number)}
                className={`w-10 h-10 flex items-center justify-center rounded-full ${
                  currentPage === number
                    ? 'bg-[#B900B3] text-white'
                    : 'text-[#B900B3] hover:bg-purple-100'
                }`}
              >
                {number}
              </button>
            ),
          )}

          <button
            onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className={`${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-[#B900B3] hover:text-[#B900B3]'}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-move-right-icon lucide-move-right"
            >
              <path d="M18 8L22 12L18 16" />
              <path d="M2 12H22" />
            </svg>
          </button>
        </div>
        <div className="flex justify-center">
          <button className="bg-white py-[30px] px-[33px] rounded-[7px] text-[#B900B3] text-[14px] font-[700]">
            未だ見ぬスナックの世界へ...
          </button>
        </div>
        <div className="flex justify-center py-10">
          <Image
            src="/assets/svg/icon_illust.svg"
            alt="post"
            width={82}
            height={80}
          />
        </div>
      </div>

      <div className="container mx-auto px-[16px] md:px-[16px] mb-[72px] md:mb-[120px]">
        <Prefecture />
      </div>
    </>
  );
}
