import { useState } from 'react';
import { PenLine } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import CouponCard from '../../components/coupon/CouponCard';
import PenIcon from '../../assets/svgs/pen.svg';

const Coupon = () => {
  const [coupons, setCoupons] = useState([
    {
      id: 1,
      forNewCustomers: true,
      title: '初回セット60分 4,000円',
      description: 'ご新規さま限定で、初回セット60分4000円にてご案内致します！',
      notes: [
        '※初回ご来店時のみ有効です',
        '※他の割引サービスとの併用はできません',
      ],
      value: '初回セット60分\n4,000円',
    },
    {
      id: 2,
      forNewCustomers: true,
      title: 'カラオケ無料',
      description: 'ご新規さま限定で、カラオケ料金無料にてご案内致します！',
      notes: [
        '※初回ご来店時のみ有効です',
        '※他の割引サービスとの併用はできません',
      ],
      value: 'カラオケ無料',
    },
  ]);

  return (
    <div className="bg-white mt-[36px]  min-h-screen flex flex-col font-notoSansJP">
      <div className="max-w-3xl  flex-1 w-full px-[16px] md:px-0">
        {/* New Coupon Button */}
        <div className="mb-[80px]">
          <button className="bg-[#1E1C1C] text-white px-[40px] py-[18px] rounded flex items-center text-[16px] font-[500] hover:bg-gray-800 transition-colors">
            <img src={PenIcon} alt="Pen Icon" className="mr-2" />
            新規発行
          </button>
        </div>

        {/* Active Coupons Section */}
        <div className="mb-8">
          <h2 className="text-xl font-medium relative pl-[20px] mb-[40px]">
            <span className="absolute left-0 top-0 h-full w-1.5 bg-[#B900B3] rounded-full"></span>
            公開中クーポン
          </h2>

          <div className="space-y-4 sm:space-y-6">
            {coupons.map((coupon) => (
              <CouponCard key={coupon.id} coupon={coupon} />
            ))}
          </div>
        </div>
      </div>

      {/* Submit Button - Fixed at bottom */}
      <div className="mt-auto pt-8 pb-4">
        <div className="max-w-3xl mx-auto flex justify-center">
          <button
            type="submit"
            className="relative px-16 py-[18px] w-full max-w-[280px] grid grid-cols-[1fr_auto] items-center border border-[#B900B3] rounded-full text-[14px] font-[700] hover:text-white text-[#B900B3] bg-white hover:bg-[#B900B3] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors"
          >
            <span className="text-center col-start-1 col-end-2">
              設定の保存
            </span>
            <ArrowRight className="h-5 w-5 col-start-2 absolute right-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Coupon;
