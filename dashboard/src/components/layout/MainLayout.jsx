import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import LogoIcon from '../../assets/svgs/logo_02.svg';
const MainLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#B900B3] overflow-x-hidden">
      {/* Sidebar - hidden on small screens, visible on md and larger */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Mobile sidebar - only shown when isSidebarOpen is true */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative h-full">
            <Sidebar isMobile={true} onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 pt-0 md:pt-[24px] pr-[0px] md:pr-[24px] pb-0 md:pb-[120px] pl-[0px] md:pl-[0px] w-[33%]">
        <main className="w-full px-[0px] pb-[64px] md:px-[64px] md:pt-[24px] md:pb-[64px] bg-white rounded-0 md:rounded-tl-[50px] md:rounded-bl-[50px] md:rounded-tr-[50px] md:rounded-br-[50px]">
          {/* Add mobile menu button */}
          <div className="md:hidden py-4 flex justify-between border-b border-[#B900B3] mb-[20px] px-[16px]">
            <img src={LogoIcon} alt="Logo" width={135} height={48}/>
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 text-[#B900B3]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-[28px] w-[28px]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
          <Header />
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
