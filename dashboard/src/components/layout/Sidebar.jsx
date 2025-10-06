import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Menu } from 'lucide-react';
import LogoIcon from '../../assets/svgs/logo.svg';
import ChatIcon from '../../assets/svgs/chat.svg';
import HomeIcon from '../../assets/svgs/Home.svg';
import LogoutIcon from '../../assets/svgs/logout.svg';
import PaymentIcon from '../../assets/svgs/payment.svg';
import ProfileIcon from '../../assets/svgs/profile.svg';
import StoreIcon from '../../assets/svgs/store.svg';
import BlogIcon from '../../assets/svgs/blog.svg';
import CouponIcon from '../../assets/svgs/coupon.svg';
import LogoutModal from '../../components/modals/logoutModal';

const Sidebar = ({ onClose, isMobile }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  useEffect(() => {
    if (!isMobile) {
      const handleResize = () => {
        if (window.innerWidth < 840) {
          setCollapsed(true);
        } else {
          setCollapsed(false);
        }
      };

      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, [isMobile]);

  const openLogoutModal = (e) => {
    e.preventDefault(); // Prevent navigation
    setIsLogoutModalOpen(true);
  };

  const handleLogout = () => {
    logout();
    setIsLogoutModalOpen(false);
    navigate('/login');
  };

  const toggleSidebar = () => {
    if (!isMobile) {
      setCollapsed(!collapsed);
    }
  };

  return (
    <>
      <div
        className={`${
          collapsed && !isMobile ? 'w-16' : 'w-64'
        } bg-[#B900B3] text-white min-h-screen flex flex-col transition-all duration-300 relative overflow-hidden font-notoSansJP`}
      >
        <div className="pt-[48px] pr-[8px] flex items-center justify-between">
          <div className="flex items-center justify-center w-full">
            {(!collapsed || isMobile) && <img src={LogoIcon} alt="Logo" />}
          </div>
          {!isMobile && (
            <button
              onClick={toggleSidebar}
              className={`text-white cursor-pointer ${collapsed ? 'absolute right-5 top-4' : ''}`}
            >
              <Menu size={28} />
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white md:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>

        <div className="flex justify-center mt-[16px] md:mt-[32px]">
          <div className="border-t border-[#FFFFFF] opacity-25 my-2 w-[191px]"></div>
        </div>

        <nav
          className={`flex-1 mt-4 ${collapsed && !isMobile ? 'ml-0' : 'ml-5'}`}
        >
          <ul className="space-y-0">
            <NavItem
              to="/"
              icon={<img src={HomeIcon} alt="Home" />}
              label="ホーム"
              collapsed={collapsed}
            />

            <NavItem
              to="/store-info"
              icon={<img src={StoreIcon} alt="Store" />}
              label="店舗情報"
              collapsed={collapsed}
            />

            <NavItem
              to="/blog"
              icon={<img src={BlogIcon} alt="Store" />}
              label="ブログ"
              collapsed={collapsed}
            />

            <NavItem
              to="/coupon"
              icon={<img src={CouponIcon} alt="Store" />}
              label="クーポン"
              collapsed={collapsed}
            />
            <div className="flex ml-4">
              <div className="border-t border-[#FFFFFF] opacity-25  w-[175px] my-[31px]"></div>
            </div>

            <NavItem
              to="/account-settings"
              icon={<img src={ProfileIcon} alt="Profile" />}
              label="アカウント設定"
              collapsed={collapsed}
            />

            <NavItem
              to="/payment-methods"
              icon={<img src={PaymentIcon} alt="Payment" />}
              label="決済方法"
              collapsed={collapsed}
            />

            <NavItem
              to="/support"
              icon={<img src={ChatIcon} alt="Support" />}
              label="サポート"
              collapsed={collapsed}
            />

            <NavItem
              to="#"
              icon={<img src={LogoutIcon} alt="Logout" />}
              label="ログアウト"
              collapsed={collapsed}
              onClick={openLogoutModal}
              skipActive={true} // This will prevent active styling
            />
          </ul>
        </nav>

        {/* <div className="border-t border-purple-400 opacity-25 my-2"></div> */}
      </div>

      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onLogout={handleLogout}
      />
    </>
  );
};

const NavItem = ({
  to,
  icon,
  label,
  collapsed,
  onClick,
  skipActive = false,
}) => {
  return (
    <li className="relative">
      <NavLink
        to={to}
        className={({ isActive }) =>
          `relative flex items-center ${
            collapsed ? 'justify-center px-2 ' : 'pl-[23px]'
          } py-[20px] md:py-[28px] ${
            !skipActive && isActive
              ? 'active-link z-50 rounded-tl-full rounded-bl-full mr-[0px]'
              : 'z-50'
          }`
        }
        onClick={onClick}
      >
        {({ isActive }) => (
          <div
            className={`flex items-center ${
              collapsed ? 'justify-center z-50' : 'gap-3'
            } relative z-10 ${
              !skipActive && isActive
                ? 'text-[#B900B3] z-50'
                : 'text-white z-50 hover:text-purple-200'
            }`}
          >
            {React.cloneElement(icon, {
              className: 'w-5 h-5',
              style: {
                filter:
                  !skipActive && isActive
                    ? 'brightness(0) saturate(100%) invert(11%) sepia(96%) saturate(5069%) hue-rotate(300deg) brightness(90%) contrast(101%)'
                    : 'brightness(0) saturate(100%) invert(100%)',
              },
            })}
            {!collapsed && <span className="font-medium">{label}</span>}
          </div>
        )}
      </NavLink>
    </li>
  );
};

export default Sidebar;
