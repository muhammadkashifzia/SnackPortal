import React from 'react';
import PenIcon from '../../assets/svgs/pen.svg';

const Blog = () => {
  return (
    <div className="bg-white py-8  font-sans  min-h-screen flex flex-col px-[16px] md:px-0">
      <div className="max-w-3xl  flex-1 w-full">
        {/* New Coupon Button */}
        <div className="mb-8">
          <button className="bg-[#1E1C1C] text-white px-[40px] py-[18px] rounded items-center text-sm hover:bg-gray-800 transition-colors h-[49px] w-[168px] flex justify-center">
            <img src={PenIcon} alt="Pen Icon" className="mr-2" />
            新規投稿
          </button>
        </div>

        {/* Active Coupons Section */}
        <div className="mb-8">
          <h2 className="text-xl font-medium relative pl-3 mb-6">
            <span className="absolute left-0 top-0 h-full w-1.5 bg-[#B900B3] rounded-full"></span>
            ブログ投稿一覧
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Blog;
