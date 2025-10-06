import React, { useState } from 'react';
import StoreInfoForm from '../../components/store/StoreInfoForm';
import StoreImageGallery from '../../components/store/StoreImageGallery';
import SearchIcon from '../../assets/svgs/tabs/searchIcon.svg';
import StoreIcon from '../../assets/svgs/tabs/storeProfile.svg';
import UserIcon from '../../assets/svgs/tabs/userIcon.svg';
import JobOpenings from '../../components/store/JobOpenings';
import UserRegistration from '../../components/store/userRegistrationTab';
import { useAuthContext } from '../../context/AuthContext';

const StoreInfo = () => {
  const { isPremium } = useAuthContext();
  const [activeTab, setActiveTab] = useState('profile'); // 'profile', 'registration', 'jobs'
  const [storeData, setStoreData] = useState({
    name: '',
    prefecture: '',
    city: '',
    address: '',
    building: '',
    access: '',
    openingHour: '16:00',
    closingHour: '24:00',
    businessDays: '日曜日',
    images: [
      { id: 1, url: '/assets/images/bar-counter.jpg', isMain: true },
      { id: 2, url: '', isMain: false },
      { id: 3, url: '', isMain: false },
      { id: 4, url: '', isMain: false },
      { id: 5, url: '', isMain: false },
      { id: 6, url: '', isMain: false },
      { id: 7, url: '', isMain: false },
      { id: 8, url: '', isMain: false },
      { id: 9, url: '', isMain: false },
      { id: 10, url: '', isMain: false },
    ],
  });

  const handleFormChange = (field, value) => {
    setStoreData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Store data submitted:', storeData);
    alert('店舗情報が更新されました');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="w-full">
            {isPremium() && (
              <section className="mb-[32px] lg:mb-12 px-[10px] md:px-[40px]">
                <p className="text-[20px] md:text-xl font-[700]">
                  -店舗基本情報
                </p>

                <h3 className="text-[16px] font-[700] mb-3 md:mb-4 text-gray-900 mt-4 md:mt-[48px]">
                  掲載画像
                </h3>
                <StoreImageGallery
                  images={storeData.images}
                  onChange={(images) => handleFormChange('images', images)}
                />
              </section>
            )}
            <div className="w-full">
              <StoreInfoForm
                storeData={storeData}
                onChange={handleFormChange}
                onSubmit={handleSubmit}
                isPremium={isPremium()}
              />
            </div>
          </div>
        );
      case 'registration':
        return (
          <div className="w-full">
            <UserRegistration />
          </div>
        );
      case 'jobs':
        return (
          <div className="w-full max-w-4xl">
            <JobOpenings />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="rounded-lg border-[1.5px] border-[#B900B3] mt-[48px]">
      {!isPremium() && (
        <div className="flex gap-2 md:gap-3 items-center mb-4 md:mb-6 md:px-[40px]">
          <div className="bg-[#B900B3] w-1 md:w-1 h-5 rounded-xl"></div>
          <h1 className="md:text-[20px] font-[700] text-[#B900B3]">店舗情報</h1>
        </div>
      )}

      {isPremium() ? (
        <>
          <div className="mb-6 md:mb-[48px] font-notoSansJP mt-[24px]">
            <div className="flex flex-col sm:flex-row sm:gap-4 md:gap-10 items-center sm:items-center relative overflow-x-auto md:px-[40px] border-b border-[#D8D8D8]">
              <button
                className={`flex items-center gap-[10px] pb-[18px] relative ${
                  activeTab === 'profile' ? 'text-[#B900B3]' : ''
                } mb-2 sm:mb-0`}
                onClick={() => setActiveTab('profile')}
              >
                <img
                  src={StoreIcon}
                  alt=""
                  className="w-5 h-5"
                  style={{
                    filter:
                      activeTab === 'profile'
                        ? 'brightness(0) saturate(100%) invert(11%) sepia(96%) saturate(5069%) hue-rotate(300deg) brightness(90%) contrast(101%)'
                        : 'brightness(0) saturate(100%) invert(0%)',
                  }}
                />
                <p
                  className={` text-[16px] font-bold whitespace-nowrap ${activeTab === 'profile' ? 'text-[#B900B3]' : 'text-gray-900'}`}
                >
                  店舗プロフィール
                </p>
                {activeTab === 'profile' && (
                  <div className="absolute bottom-0 left-0 w-full h-[6px]  bg-[#B900B3]"></div>
                )}
              </button>
              <button
                className={`flex items-center gap-[10px] pb-3 relative ${
                  activeTab === 'registration' ? 'text-[#B900B3]' : ''
                } mb-2 sm:mb-0`}
                onClick={() => setActiveTab('registration')}
              >
                <img
                  src={UserIcon}
                  alt=""
                  className="w-5 h-5"
                  style={{
                    filter:
                      activeTab === 'registration'
                        ? 'brightness(0) saturate(100%) invert(11%) sepia(96%) saturate(5069%) hue-rotate(300deg) brightness(90%) contrast(101%)'
                        : 'brightness(0) saturate(100%) invert(0%)',
                  }}
                />
                <p
                  className={` text-[16px] font-bold whitespace-nowrap ${activeTab === 'registration' ? 'text-[#B900B3]' : 'text-gray-900'}`}
                >
                  ママ登録
                </p>
                {activeTab === 'registration' && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-[#B900B3]"></div>
                )}
              </button>
              <button
                className={`flex items-center gap-[10px] pb-3 relative ${
                  activeTab === 'jobs' ? 'text-[#B900B3]' : ''
                } mb-2 sm:mb-0`}
                onClick={() => setActiveTab('jobs')}
              >
                <img
                  src={SearchIcon}
                  alt=""
                  className="w-5 h-5"
                  style={{
                    filter:
                      activeTab === 'jobs'
                        ? 'brightness(0) saturate(100%) invert(11%) sepia(96%) saturate(5069%) hue-rotate(300deg) brightness(90%) contrast(101%)'
                        : 'brightness(0) saturate(100%) invert(0%)',
                  }}
                />
                <p
                  className={`text-[16px] font-bold whitespace-nowrap ${activeTab === 'jobs' ? 'text-[#B900B3]' : 'text-gray-900'}`} >
                  求人情報
                </p>
                {activeTab === 'jobs' && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-[#B900B3]"></div>
                )}
              </button>
            </div>
          </div>
          <div className="w-full ">{renderTabContent()}</div>
        </>
      ) : (
        <div className="w-full">
          <StoreInfoForm
            storeData={storeData}
            onChange={handleFormChange}
            onSubmit={handleSubmit}
            isPremium={false}
          />
        </div>
      )}
    </div>
  );
};

export default StoreInfo;
