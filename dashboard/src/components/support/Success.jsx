import React from 'react';
import WomenIcon from '../../assets/svgs/success/women.svg';
import ThankYouIcon from '../../assets/svgs/success/thankyouIcon.svg';

const Success = () => {
  return (
    <div className="flex flex-col items-center justify-center mx-auto font-notoSansJP">
      {/* Completion Title */}
      <h2 className="text-[20px] font-[900] text-[#B900B3] mb-6">送信完了</h2>

      {/* Divider */}
      <div className="w-10 h-[1px] bg-[#B900B3] mb-10"></div>

      {/* Thank You Message */}
      <h3 className="text-[20px] font-[900] text-[#B900B3] mb-[30px]">
        お問い合わせありがとうございました
      </h3>

      {/* Message Box */}
      <div className=" pt-8 px-10 rounded-lg mb-12  w-full mx-auto relative">
        <p className="text-center text-[#1E1C1C] text-[16px] font-[400] leading-[28px]">
          この度はスナックサファリにお問い合わせ頂き、誠にありがとうございます。
        </p>
        <p className="text-center text-[#1E1C1C] text-[16px] font-[400] leading-[28px]">
          内容を確認させて頂いた上、サポート窓口よりご連絡致します。
        </p>
        {/* <div className="absolute"></div> */}
        <img
          src={ThankYouIcon}
          alt="Thank You Icon"
          className="absolute top-0 left-2 -translate-y-1/8"
        />
      </div>

      {/* Illustration */}

      <img src={WomenIcon} alt="Women Icon" />
    </div>
  );
};

export default Success;
