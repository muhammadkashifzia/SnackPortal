'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function MobileSidebar({
  sidebarOpen,
  setSidebarOpen,
  user,
  handleLogout,
}) {
  const [isClient, setIsClient] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    setIsClient(false);
  }, []);

  if (!sidebarOpen) return null;

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
  };

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const handleCancelLogout = () => {
    setShowLogoutModal(false);
  };

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    setSidebarOpen(false);
    handleLogout();
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-[#171717a3] z-40"
          onClick={handleCloseSidebar}
        />
      )}

      {sidebarOpen && (
        <div
          className={`fixed top-0 left-0 h-full w-80 bg-white shadow-lg transition-transform duration-300 py-[27.36px] z-50 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="absolute left-[16px] cursor-pointer">
            <button onClick={handleCloseSidebar}>
              <Image
                src="/assets/svg/icon_close.svg"
                alt="Close Icon"
                width={17}
                height={16}
                className="cursor-pointer"
              />
            </button>
          </div>

          <div className="pt-[36.67px] px-[40px] overflow-y-auto h-full">
            {!isClient && user && (
              <div className="mb-[32px]">
                <Link href="/" onClick={handleCloseSidebar}>
                  <Image
                    src="/assets/svg/logo.svg"
                    alt="Snack Safari Logo"
                    className="mb-[32px] mx-auto"
                    width={180}
                    height={64}
                  />
                </Link>
              </div>
            )}

            {isClient && user ? (
              <div className="text-center text-[#B900B3] font-bold mb-[64px] flex gap-x-[16px] items-center ">
                <div className="flex justify-center mb-2">
                  <Image
                    src={user.avatar || '/placeholder.svg'}
                    alt="Avatar"
                    width={64}
                    height={64}
                    className="rounded-full w-[64px] h-[64px] object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-[#222222] font-normal text-[16px] mb-[4px]">
                    {user.name}
                  </p>
                  <p className="text-[#888888] text-[12px] font-normal">
                    マイページ
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-[8px] mb-[32px]">
                <Link
                  href="/login"
                  onClick={handleCloseSidebar}
                  className="w-full border border-[#B900B3] text-[#B900B3] font-semibold py-2 rounded flex justify-center items-center space-x-2"
                >
                  <Image
                    src="/assets/svg/icon_user_fill.svg"
                    alt="User Icon"
                    width={14}
                    height={14}
                  />
                  <span className="text-[14px] font-[600]">ログイン</span>
                </Link>
                <Link
                  href="/register"
                  onClick={handleCloseSidebar}
                  className="w-full bg-[#B900B3] text-white py-2 rounded flex justify-center items-center space-x-2"
                >
                  <Image
                    src="/assets/svg/icon_glass.svg"
                    alt="Glass Icon"
                    width={14}
                    height={14}
                  />
                  <span className="text-[14px] font-[600]">新規登録</span>
                </Link>
              </div>
            )}

            <div className="pb-[32px] mb-[32px] border-b border-[#EAEAEA]">
              <h2 className="font-[700] text-[#B900B3] text-[18px] mb-[16px] flex items-center gap-[8px]">
                <Image
                  src="/assets/svg/icon_search_hb-open.svg"
                  alt="Search Icon"
                  width={18}
                  height={18}
                />
                スナックを探す
              </h2>
              <ul className="ml-4 space-y-[12px] text-[#B900B3] font-medium text-[14px]">
                <li className="cursor-pointer" onClick={handleCloseSidebar}>
                  — スナック検索
                </li>
                <li className="cursor-pointer" onClick={handleCloseSidebar}>
                  — 現在地から検索
                </li>
              </ul>
            </div>

            {isClient && user && (
              <div className="pb-[32px] mb-[32px] border-b border-[#EAEAEA]">
                <ul className="space-y-[16px] text-[#1E1C1C] text-[16px] font-bold">
                  <li>
                    <Link
                      href={`/profile?tab=気になるスナック`}
                      className="flex items-center gap-[8px] font-bold"
                      onClick={handleCloseSidebar}
                    >
                      <Image
                        src="/assets/svg/icon_heart.svg"
                        alt="Heart Icon"
                        width={16}
                        height={14}
                      />
                      気になるスナック
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/profile?tab=行ったスナック`}
                      className="flex items-center gap-[8px] font-bold"
                      onClick={handleCloseSidebar}
                    >
                      <Image
                        src="/assets/svg/icon_been02.svg"
                        alt="Been Icon"
                        width={16}
                        height={16}
                      />
                      行ったスナック
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/profile?tab=お気に入りママ`}
                      className="flex items-center gap-[8px] font-bold"
                      onClick={handleCloseSidebar}
                    >
                      <Image
                        src="/assets/svg/icon_mama.svg"
                        alt="Mama Icon"
                        width={16}
                        height={16}
                      />
                      お気に入りママ
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`/profile?tab=ボトルキープ`}
                      className="flex items-center gap-[8px] font-bold"
                      onClick={handleCloseSidebar}
                    >
                      <Image
                        src="/assets/svg/icon_keep.svg"
                        alt="Keep Icon"
                        width={16}
                        height={16}
                      />
                      ボトルキープ
                    </Link>
                  </li>
                </ul>
              </div>
            )}

            <ul className="text-[#222222] space-y-[16px] text-[14px] font-normal ml-[10px]">
              <li>お知らせ</li>
              <li>スナックマガジン</li>
              <li>グッズ</li>
              {isClient && user && (
                <li className="cursor-pointer">
                  <span onClick={handleLogoutClick}>ログアウト</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      )}

      {showLogoutModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-[#171717a3]">
          <div className="bg-white rounded-[10px] w-[90%] max-w-[360px] text-center px-[24px] pt-[24px] pb-[48px]">
            <p className="text-[16px] font-bold mb-[24px]">
              ログアウトしますか？
            </p>
            <hr className="mb-[32px] text-[#DEDEDE]" />
            <button
              onClick={handleConfirmLogout}
              className="bg-[#FF0000] text-white w-full py-3 rounded-[10px] font-bold mb-[24px]"
            >
              ログアウトする
            </button>
            <button
              onClick={handleCancelLogout}
              className="text-[#FF0000] font-bold text-[15px] cursor-pointer"
            >
              キャンセル
            </button>
          </div>
        </div>
      )}
    </>
  );
}
