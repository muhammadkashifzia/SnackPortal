'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import MobileSidebar from '@/components/MobileSidebar';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const user = {
    name: '田中 太郎',
    avatar: '/assets/images/profile-images.png',
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative z-10 bg-[#FAF8F4]">
      <header className="container mx-auto text-white py-[13px] md:py-[24px] flex items-center justify-center md:justify-between px-4 relative">
        <Link href="/" className="flex-shrink-0">
          <Image
            src="/assets/svg/logo.svg"
            alt="Logo"
            width={69}
            height={24}
            className="w-[69px] h-[24px] md:w-[158px] md:h-[56px]"
          />
        </Link>
        <button
          onClick={(e) => {
            e.preventDefault();
            setMobileSearchOpen((prev) => !prev);
          }}
          className="absolute top-[50%] left-[16px] transform -translate-y-1/2 block md:hidden"
        >
          <Image
            src={
              mobileSearchOpen
                ? '/assets/svg/icon_close.svg'
                : '/assets/svg/icon_search_mobile.svg'
            }
            alt="Search Toggle"
            width={20}
            height={20}
          />
        </button>
        <div className="hidden md:flex w-[70%] justify-end gap-[16px]">
          <div className="w-full max-w-[708px] relative">
            <input
              type="text"
              placeholder="スナックを探す"
              className="border border-[#ffffff] bg-white rounded-[10px] pl-[16px] pr-[45px] py-2 h-[48px] text-[#1E1C1C] placeholder-[#ADADAD] w-full focus:outline-none focus:border-[#B900B3]"
            />
            <Image
              src="/assets/svg/icon_search_header.svg"
              alt="Search"
              width={20}
              height={20}
              className="absolute top-1/2 right-[16px] transform -translate-y-1/2 cursor-pointer"
            />
          </div>

          {!user ? (
            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="focus:outline-none w-[48px] h-[48px]"
              >
                <Image
                  src={user.avatar}
                  alt="Profile"
                  width={40}
                  height={40}
                  className="rounded-full w-[48px] h-[48px] object-cover object-top cursor-pointer"
                />
              </button>
              {isOpen && (
                <div className="absolute right-0 mt-[8px] w-[240px] bg-[#B900B3] text-white rounded-[10px] shadow-lg pl-[16px] pr-[24px] pt-[18px] pb-[24px] z-50">
                  <div className="flex items-center gap-[8px]">
                    <Image
                      src="/assets/svg/icon_glass.svg"
                      alt="Glass"
                      width={20}
                      height={20}
                      className="w-[32px] h-[32px]"
                    />
                    <div>
                      <div className="font-bold text-[15px]">{user.name}</div>
                      <div className="text-[12px] font-[300]">
                        マイページ表示
                      </div>
                    </div>
                  </div>
                  <hr className="my-[16px] border-white" />
                  <ul className="space-y-3 text-[14px] font-bold">
                    {[
                      '気になるスナック',
                      '行ったスナック',
                      'お気に入りママ',
                      'ボトルキープ',
                    ].map((label) => (
                      <li key={label}>
                        <Link
                          href={`/profile?tab=${label}`}
                          className="cursor-pointer"
                          onClick={() => setIsOpen(false)}
                        >
                          – {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <hr className="my-[16px] border-white" />
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="text-left font-bold text-[14px]"
                  >
                    ログアウト
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="contents">
              <Link
                href="/login"
                className="border border-[#B900B3] text-[#B900B3] px-3 py-[12px] rounded-[5px] flex items-center gap-[4px] justify-center cursor-pointer max-w-[112px] w-full h-[48px]"
              >
                <Image
                  src="/assets/svg/icon_user_fill.svg"
                  alt="User Icon"
                  width={14}
                  height={14}
                />
                <span className="text-[15px] font-semibold">ログイン</span>
              </Link>
              <Link
                href="/register"
                className="bg-[#B900B3] text-white px-3 py-[12px] rounded-[5px] flex items-center gap-[4px] justify-center cursor-pointer text-[15px] font-bold max-w-[112px] w-full h-[48px]"
              >
                <Image
                  src="/assets/svg/icon_glass.svg"
                  alt="Glass Icon"
                  width={15}
                  height={15}
                />
                <span className="text-[15px] font-semibold">新規登録</span>
              </Link>
            </div>
          )}
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden mr-4 focus:outline-none absolute right-[0px] top-[50%] transform -translate-y-1/2"
        >
          <div className="w-[32px] h-6 relative flex flex-col justify-center items-center">
            {sidebarOpen ? (
              <>
                <span className="absolute h-0.5 w-full bg-black rotate-45" />
                <span className="absolute h-0.5 w-full bg-black -rotate-45" />
              </>
            ) : (
              <>
                <span className="absolute h-0.5 w-full bg-black top-[30%]" />
                <span className="absolute h-0.5 w-full bg-black top-[60%]" />
              </>
            )}
          </div>
        </button>
      </header>

      {mobileSearchOpen && (
        <div className="md:hidden px-[10px] py-[10px] bg-[#39A176] absolute top-[50px] left-0 w-full">
          <div className="w-full relative">
            <input
              type="text"
              placeholder="キーワードでスナック検索"
              className="border bg-white rounded-[5px] pl-[18px] pr-[45px] py-[15px] h-[48px] text-[#1E1C1C] placeholder-[#ADADAD] w-full"
            />
            <Image
              src="/assets/svg/icon_search_mobile.svg"
              alt="Search Icon"
              width={20}
              height={20}
              className="absolute top-1/2 right-[16px] transform -translate-y-1/2"
            />
          </div>
        </div>
      )}

      <MobileSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        user={user}
      />
    </div>
  );
}
