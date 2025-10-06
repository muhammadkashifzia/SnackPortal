import React from 'react';
import { useLocation } from 'react-router-dom';
import HeaderIcon from '../../assets/svgs/headerIcon.svg';

const Header = () => {
  const location = useLocation();
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'スナックサファリ ＜店舗用＞管理画面';
      case '/store-info':
        return 'スナックサファリ <店舗用>管理画面';
      case '/account-settings':
        return 'スナックサファリ ＜店舗用＞管理画面';
      case '/payment-methods':
        return 'スナックサファリ ＜店舗用＞管理画面';
      case '/support':
        return 'サポート';
      default:
        return 'スナックサファリ ＜店舗用＞管理画面';
    }
  };

  return (
    <header className=" flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-[#EEEEEE] pb-[16px] px-[16px] md:px-0">
      <h1 className="text-[20px] md:text-xl font-[700] text-[#1E1C1C] font-notoSansJP text-center sm:text-left">
        {getPageTitle()}
      </h1>
      <div className="flex items-center">
        <p className="text-[#B900B3] flex items-center gap-1 font-notoSansJP font-[900] text-[18px] md:text-lg bg-[#F6F6F6] px-2 py-2 md:px-2 md:py-2.5 rounded">
          スナックりえ
          <img
            src={HeaderIcon}
            alt=""
            className="text-[#B900B3] mt-0.5 w-4 h-4 md:w-5 md:h-5"
          />
        </p>
      </div>
    </header>
  );
};

export default Header;
