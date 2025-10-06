import React from 'react';
import CouponIcon from '../../assets/svgs/coupon/couponIcon.svg';
import SpecialIcon from '../../assets/svgs/coupon/specialIcon.svg';

const CouponCard = ({ coupon }) => {
  return (
    <div>
      <div
        key={coupon.id}
        className="border border-[#B900B3] rounded-[10px] overflow-hidden flex flex-col sm:flex-row"
      >
        {/* Coupon Vertical Bar - Hidden on mobile, shown on sm+ */}
        <div className="hidden sm:flex w-12 flex-col items-center justify-center text-[#B900B3] text-[32p] font-normal py-2">
          <img src={CouponIcon} alt="Coupon Icon" />
        </div>

        {/* Coupon Content */}
        <div className="flex-1 p-4 sm:py-5 relative">
          {/* Dashed border - positioned absolutely and centered */}
          <div className="hidden sm:block absolute right-0 top-1/2 transform -translate-y-1/2 h-4/5 border-r-2 border-dashed border-[#B900B3]"></div>

          <div className="pr-0 sm:pr-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-[8px]">
              {coupon.forNewCustomers && (
                <span className="inline-block bg-[#B900B3] font-[400] text-white text-[14px] p-[4px] mb-2 sm:mb-0 w-fit">
                  ご新規さま
                </span>
              )}
              <h3 className="text-[15px] font-[700] text-[#B900B3]">
                {coupon.title}
              </h3>
            </div>

            <p className="text-[14px] font-[400] mt-[8px] sm:mt-0  mb-[42px]">
              {coupon.description}
            </p>
            <div className="text-[14px] font-[400] text-gray-500 space-y-1">
              {coupon.notes.map((note, index) => (
                <p key={index}>{note}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Coupon Value */}
        <div className=" sm:w-[242px] rounded-[5px] m-[16px] bg-[#B900B3] flex items-center justify-center p-4 sm:p-0">
          <img src={SpecialIcon} alt="Special Icon" className="absolute" />
          <p className="text-white text-center text-[15px] sm:text-xl font-[700] whitespace-pre-line leading-relaxed">
            {coupon.value}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CouponCard;
