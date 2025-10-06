import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Features = ({ featureFilters, setIsModalOpen2, handleFeatureClick }) => {
  return (
    <div>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#00000099] px-4">
        <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg shadow-lg relative">
          <div className="relative mb-6 border-b border-[#B900B3]">
            <h2 className="text-center text-[#B900B3] font-bold text-[18px] pb-[20px] pt-[16px]">
              こだわり条件から探す
            </h2>
            <button
              onClick={() => setIsModalOpen2(false)}
              className="absolute top-[50%] translate-y-[-50%] right-4 text-[#000000] text-[40px] hover:text-gray-700 cursor-pointer leading-[33px]"
            >
              ×
            </button>
          </div>
          <div className="border-b border-[#EAEAEA] flex flex-col md:flex-row gap-x-[12px] w-full pb-[456px] px-[16px] md:px-[56px]">
            <label className="font-bold text-[#1E1C1C] text-[14px] md:text-[16px] w-[140px] inline-flex mb-[16px] md:mb-0">
              お店の特徴
            </label>
            <div className="w-full flex gap-x-[30px]: md:gap-x-[56px] gap-y-[16px] flex-wrap">
              {featureFilters.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 w-[110px] md:w-[155px]"
                >
                  <input
                    id={`feature-${feature}`}
                    type="checkbox"
                    className="custom-checkbox appearance-none"
                  />
                  <label
                    htmlFor={`feature-${feature}`}
                    className="text-[14px] md:text-[16px] font-normal cursor-pointer text-[#1E1C1C]"
                  >
                    {feature}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Link href="/search">
              <button
                className="w-full bg-[#B900B3] hover:bg-pink-600 text-white py-[22px] font-bold rounded-b cursor-pointer flex items-center justify-center gap-[8px]"
                onClick={() => setIsModalOpen2(false)}
              >
                この条件から探す{' '}
                <Image
                  src="/assets/svg/icon_search_filter.svg"
                  alt="search"
                  width={14}
                  height={14}
                />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
