import React from 'react';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import fieldArrowIcon from '../../assets/svgs/fieldArrowIcon.svg';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';
import CheckBoxField from '../common/CheckBoxField';

const JobOpenings = () => {
  const [formData, setFormData] = useState({
    openTime: '16:00',
    closeTime: '24:00',
    closedDays: '',
    employmentType: 'アルバイト',
    wageType: '時給',
    wage: '¥1,100',
    benefits: {
      transportation: true,
      meals: true,
      noOvertime: false,
      promotion: false,
      shuttle: false,
      housing: false,
    },
    features: {
      noExperience: true,
      experienced: true,
      blankOk: false,
      hairFree: false,
      dressFree: false,
      piercingsOk: false,
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleCheckboxChange = (category, name) => {
    setFormData((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [name]: !prev[category][name],
      },
    }));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full  space-y-[32px] font-notoSansJP mb-10 px-[12px] md:px-[40px] md:mb-10"
    >
      <div className="max-w-[310px] space-y-[32px]">
        {/* Job Information Header */}
        <h2 className="text-[20px] font-[700] text-[#1E1C1C] pb-[8px]">
          ー求人情報
        </h2>

        {/* Working Hours */}
        <div>
          <label className="block text-[16px] font-[700] text-[#1E1C1C]">
            勤務時間
          </label>
          <div className="flex items-center space-x-2">
            <SelectField
              value={formData.openTime}
              onChange={(e) =>
                setFormData({ ...formData, openTime: e.target.value })
              }
              options={[...Array(24)].map((_, i) => ({
                value: `${i.toString().padStart(2, '0')}:00`,
                label: `${i.toString().padStart(2, '0')}:00`,
              }))}
              className="w-full"
            />
            <span className="text-black font-[700] text-[20px]">〜</span>
            <SelectField
              value={formData.closeTime}
              onChange={(e) =>
                setFormData({ ...formData, closeTime: e.target.value })
              }
              options={[...Array(24)].map((_, i) => ({
                value: `${i.toString().padStart(2, '0')}:00`,
                label: `${i.toString().padStart(2, '0')}:00`,
              }))}
              className="w-full"
            />
          </div>
        </div>

        {/* Employment Type */}
        <div>
          <SelectField
            label="雇用形態"
            value={formData.employmentType}
            onChange={(e) =>
              setFormData({ ...formData, employmentType: e.target.value })
            }
            options={[
              { value: 'アルバイト', label: 'アルバイト' },
              { value: 'パート', label: 'パート' },
              { value: '正社員', label: '正社員' },
            ]}
          />
        </div>

        {/* Hourly/Daily Wage */}
        <div>
          <label className="block text-[16px] font-[700] text-[#1E1C1C] mb-0">
            時給 / 日給
          </label>
          <div className="flex gap-2">
            <SelectField
              value={formData.wageType}
              onChange={(e) =>
                setFormData({ ...formData, wageType: e.target.value })
              }
              options={[
                { value: '時給', label: '時給' },
                { value: '日給', label: '日給' },
              ]}
              className="w-28"
            />
            <InputField
              type="text"
              value={formData.wage}
              onChange={(e) =>
                setFormData({ ...formData, wage: e.target.value })
              }
              placeholder="例) ¥1,100"
              className="flex-1"
            />
          </div>
        </div>
      </div>

      {/* Closed Days */}
      {/* <div>
        <InputField
          label="定休日"
          type="text"
          value={formData.closedDays}
          onChange={(e) =>
            setFormData({ ...formData, closedDays: e.target.value })
          }
          placeholder="例）日曜日"
        />
      </div> */}
      <label class="block text-[16px] font-[700] text-[#1E1C1C] mb-0 !mt-0">
        時給 / 日給
      </label>
      <div className="bg-[#F6F6F6] px-[32px] pt-[22px] pb-[48px] rounded-[5px] !mt-[26px]">
        {/* Benefits */}
        <div>
          <div className="mb-[16px]">
            <div className="flex items-center pb-[12px]">
              <div className="h-5 w-1 sm:h-6 sm:w-2 bg-[#B900B3] rounded-t-full rounded-b-full mr-[12px]"></div>
              <label className="text-[16px] sm:text-base md:text-[16px] font-medium text-[#1E1C1C]">
                待遇
              </label>
            </div>
            <div className="w-full h-px sm:h-[1px] bg-[#D0D0D0] mb-2 sm:mb-3"></div>
          </div>

          {/* Checkbox Grid - Responsive layout */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {[
              { id: 'transportation', label: '交通費支給' },
              { id: 'meals', label: 'まかないあり' },
              { id: 'noOvertime', label: '残業なし' },
              { id: 'promotion', label: '社員登用あり' },
              { id: 'shuttle', label: '送迎あり' },
              { id: 'housing', label: '寮・社宅あり' },
            ].map((item) => (
              <CheckBoxField
                key={item.id}
                name={item.id}
                label={item.label}
                checked={formData.benefits[item.id]}
                onChange={() => handleCheckboxChange('benefits', item.id)}
                labelClassName="whitespace-nowrap"
              />
            ))}
          </div>
        </div>

        {/* Features */}
        <div>
          {/* Heading Section - Responsive sizing */}
          <div>
            <div className="flex items-center mb-1 mt-6 sm:mt-8 pb-[12px]">
              <div className="h-5 w-1 sm:h-6 sm:w-2 bg-[#B900B3] rounded-t-full rounded-b-full mr-2"></div>
              <label className="text-[16px] sm:text-base font-medium text-[#1E1C1C]">
                特徴
              </label>
            </div>
            <div className="w-full h-px sm:h-[1px] bg-[#D0D0D0] mb-3 sm:mb-4"></div>
          </div>

          {/* Checkbox Grid - Responsive columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {[
              { id: 'noExperience', label: '未経験OK' },
              { id: 'experienced', label: '経験者歓迎' },
              { id: 'blankOk', label: 'ブランクOK' },
              { id: 'hairFree', label: '髪型・髪色自由' },
              { id: 'dressFree', label: '服装自由' },
              { id: 'piercingsOk', label: 'ネイル・ピアスOK' },
            ].map((item) => (
              <CheckBoxField
                key={item.id}
                name={item.id}
                label={item.label}
                checked={formData.features[item.id]}
                onChange={() => handleCheckboxChange('features', item.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-[32px] flex justify-center">
        <button
          type="submit"
          className="relative px-16 py-[18px] w-full max-w-[280px] grid grid-cols-[1fr_auto] items-center border border-[#B900B3] rounded-full text-[14px] font-[700] hover:text-white text-[#B900B3] bg-white hover:bg-[#B900B3] focus:outline-none focus:ring-2 "
        >
          <span className="text-center col-start-1 col-end-2">設定の保存</span>
          <ArrowRight className="h-5 w-5 col-start-2  absolute right-4" />
        </button>
      </div>
    </form>
  );
};

export default JobOpenings;
