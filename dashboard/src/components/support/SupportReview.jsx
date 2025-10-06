import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const SupportReview = ({ formData, handleConfirmSubmit, handleBack }) => {
  return (
    <div>
      <div className="space-y-[40px] font-notoSansJP">
        {/* Name Confirmation */}
        <div>
          <h2 className="text-[16px] font-[700] text-[#1E1C1C] mb-2">名前</h2>
          <p className="text-[#3F3F3F] text-[14px] font-[500]">
            {formData.nameKanji} / {formData.nameKana}
          </p>
        </div>

        {/* Email Confirmation */}
        <div>
          <h2 className="text-[16px] font-[700] text-[#111111] mb-2">
            メールアドレス
          </h2>
          <p className="text-[#3F3F3F] text-[14px] font-[500]">
            {formData.email}
          </p>
        </div>

        {/* Inquiry Content Confirmation */}
        <div>
          <h2 className="text-[16px] font-[700] text-[#111111] mb-2">
            お問い合わせ内容
          </h2>
          <p className="text-[#3F3F3F] text-[14px] font-[500] leading-[24px] tracking-[2px]">
            {formData.inquiry}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-[26px] space-y-4">
          {/* Submit Button - Now matches Back button structure */}
          <div className="flex justify-center ">
            <button
              type="submit"
              onClick={handleConfirmSubmit}
              className="relative px-[105px] py-[18px] w-full max-w-[240px] flex items-center justify-center border border-[#B900B3] rounded-full text-[14px] font-[700] hover:text-white text-[#B900B3] bg-white hover:bg-[#B900B3] focus:outline-none transition-colors"
            >
              <span>送信</span>
              <ArrowRight className="h-5 w-5 absolute right-4" />
            </button>
          </div>

          {/* Back Button */}
          <div className="flex justify-center pb-4">
            <button
              type="submit"
              onClick={handleBack}
              className="relative px-[105px] py-[18px] w-full max-w-[240px] flex items-center justify-center border border-[#B900B3] rounded-full text-[14px] font-[700] hover:text-white text-[#B900B3] bg-white hover:bg-[#B900B3] focus:outline-none transition-colors"
            >
              <ArrowLeft className="h-5 w-5 absolute left-4" />
              <span>修正</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportReview;
