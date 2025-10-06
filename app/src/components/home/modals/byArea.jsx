import React from 'react';
import Image from 'next/image';
import Link from 'next/link';


const ByArea = ({ areaRegions, setIsModalOpen, handleAreaClick }) => {
  return (
    <div>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#00000099] px-4">
        <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg shadow-lg relative">
          <div className="border-b border-[#B900B3] mb-[16px] md:mb-[24px] relative">
            <h2 className="text-center text-[#B900B3] font-bold text-[18px] pb-[20px] pt-[16px]">
              都道府県から探す
            </h2>
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-0 right-4 text-[#000000] text-[40px] hover:text-gray-700 cursor-pointer"
            >
              ×
            </button>
          </div>
          <div className="space-y-[32px] md:space-y-[24px] px-[16px] md:px-[56px]">
            {areaRegions.map((region) => (
              <div
                className="border-b border-[#EAEAEA] flex flex-col md:flex-row gap-x-[12px] w-full pb-[24px]"
                key={region.label}
              >
                <p className="font-bold text-[#1E1C1C] text-[14px] md:text-[16px] w-[140px] inline-flex mb-[16px] md:mb-0">
                  {region.label}
                </p>
                <div className="w-full flex gap-x-[30px] md:gap-x-[56px] gap-y-[16px] flex-wrap">
                  {region.prefectures.map((pref) => (
                    <div
                      key={pref}
                      className="flex items-center text-sm flex-row gap-[12px]"
                    >
                      <input
                        type="checkbox"
                        id={`pref-${pref}`}
                        className="custom-checkbox appearance-none"
                      />
                      <label
                        htmlFor={`pref-${pref}`}
                        className="text-[14px] md:text-[16px] font-normal cursor-pointer text-[#1E1C1C]"
                      >
                        {pref}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-[6px]">
            <Link href="/search">
              <button
                className="w-full bg-[#B900B3] hover:bg-pink-600 text-white py-[22px] font-bold rounded-b cursor-pointer flex items-center justify-center gap-[8px]"
                onClick={() => setIsModalOpen(false)}
              >
                この都道府県から探す{' '}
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

export default ByArea;
