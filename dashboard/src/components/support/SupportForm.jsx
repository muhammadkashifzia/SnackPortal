import React from 'react';
import { Link } from 'react-router-dom'; // Fixed import
import { ArrowRight } from 'lucide-react';
import InputField from '../common/InputField';

const SupportForm = ({ formData, handleChange, handleSubmit }) => {
  return (
    <>
      {/* Introduction Text */}
      <p className="text-[#1E1C1C] mb-[48px] font-[500] text-[16px] font-notoSansJP">
        お困りの内容やサービスの不具合については、このページからサポートデスクへお問い合わせできます。
      </p>

      <form onSubmit={handleSubmit} className=" font-notoSansJP">
        {/* Name Fields */}
        <div>
          <label className="block text-[16px] font-[700] text-[#1E1C1C]  relative">
            お名前
            <span
              className="absolute top-0   left-[50px] w-1 h-1 rounded-full bg-[#FA5A29]"
              aria-hidden="true"
            ></span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              type="text"
              name="nameKanji"
              value={formData.nameKanji}
              onChange={handleChange}
              placeholder="例）田中 花子（漢字）"
              required
            />
            <InputField
              type="text"
              name="nameKana"
              value={formData.nameKana}
              onChange={handleChange}
              placeholder="例）タナカ ハナコ（カナ）"
              required
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-[16px] font-[700] text-[#1E1C1C] relative">
            メールアドレス
            <span
              className="absolute top-0 left-[112px] w-1 h-1 rounded-full bg-[#FA5A29]"
              aria-hidden="true"
            ></span>
          </label>
          <InputField
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="例）example@email.com"
            required
          />
        </div>

        {/* Inquiry Content */}
        <div>
          <label className="block text-[16px] font-[700] text-[#1E1C1C] mb-2">
            お問い合わせ内容
          </label>
          <textarea
            name="inquiry"
            value={formData.inquiry}
            onChange={handleChange}
            placeholder="お問い合わせをご記入ください。"
            className="w-full h-48 px-4 py-3 bg-[#EFEFEF] border-0 rounded-[5px] focus:outline-none focus:border-[#B900B3] focus:ring-2 focus:ring-[#B900B3] resize-none"
            required
          />
        </div>

        {/* Privacy Policy Note */}
        <div className="text-[14px] text-[#1E1C1C] font-[400] mt-[26px]">
          ※お客様よりいただいた個人情報は
          <Link to="/privacy-policy" className="text-[#3B82F6] underline">
            {' '}
            {/* Changed href to to */}
            プライバシーポリシー
          </Link>
          の内容で取り扱わせていただきます。
        </div>

        {/* Submit Button */}
        <div className="pt-8 pb-4">
          <div className="flex justify-center">
            <button
              type="submit"
              className="relative px-16 py-[18px] w-full max-w-[280px] grid grid-cols-[1fr_auto] items-center border border-[#B900B3] rounded-full text-[14px] font-[700] hover:text-white text-[#B900B3] bg-white hover:bg-[#B900B3] focus:outline-none  transition-colors"
            >
              <span className="text-center col-start-1 col-end-2">確認</span>
              <ArrowRight className="h-5 w-5 col-start-2 absolute right-4" />
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default SupportForm;
