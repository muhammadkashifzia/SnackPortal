import React from 'react';
import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import fieldArrowIcon from '../../assets/svgs/fieldArrowIcon.svg';
import InputField from '../common/InputField';
import CheckBoxField from '../common/CheckBoxField';
import SelectField from '../common/SelectField';

const StoreInfoForm = ({ storeData, onChange, onSubmit, isPremium }) => {
  const [formData, setFormData] = useState({
    storeName: '',
    prefecture: '',
    city: '',
    streetAddress: '',
    buildingName: '',
    access: '',
    openTime: '16:00',
    closeTime: '24:00',
    closedDays: '',
    // Payment Methods
    cashAvailable: true,
    cashNotAvailable: false,
    creditCards: {
      visa: true,
      master: true,
      jcb: false,
      amex: false,
      diners: false,
    },
    electronicMoneyAvailable: true,
    electronicMoneyNotAvailable: false,
    qrPayments: {
      paypay: true,
      rakutenPay: false,
      merpay: false,
      dPay: false,
      auPay: false,
    },
    // Social Media
    instagram: '',
    // Store Features
    storeFeatures: '',
    // Seating & Facilities
    seats: '',
    privateRental: '',
    smoking: '',
    karaoke: '',
    parking: '',
  });

  const prefectureOptions = [
    { value: 'tokyo', label: '東京都' },
    { value: 'osaka', label: '大阪府' },
    // Add more prefectures as needed
  ];

  const cityOptions = [
    { value: 'shinjuku', label: '新宿区' },
    { value: 'shibuya', label: '渋谷区' },
    // Add more cities as needed
  ];

  const privateRentalOptions = [
    { value: 'available', label: '可能' },
    { value: 'unavailable', label: '不可' },
  ];

  const smokingOptions = [
    { value: 'smoking', label: '喫煙可' },
    { value: 'non-smoking', label: '禁煙' },
    { value: 'separated', label: '分煙' },
  ];

  const karaokeOptions = [
    { value: 'available', label: 'あり' },
    { value: 'unavailable', label: 'なし' },
  ];

  const parkingOptions = [
    { value: 'available', label: 'あり' },
    { value: 'unavailable', label: 'なし' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleCreditCardChange = (card) => {
    setFormData({
      ...formData,
      creditCards: {
        ...formData.creditCards,
        [card]: !formData.creditCards[card],
      },
    });
  };

  const handleQRPaymentChange = (payment) => {
    setFormData({
      ...formData,
      qrPayments: {
        ...formData.qrPayments,
        [payment]: !formData.qrPayments[payment],
      },
    });
  };

  const handleCashChange = (e) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
      [name === 'cashAvailable' ? 'cashNotAvailable' : 'cashAvailable']:
        !checked,
    }));
  };

  const handleElectronicMoneyChange = (e) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
      [name === 'electronicMoneyAvailable'
        ? 'electronicMoneyNotAvailable'
        : 'electronicMoneyAvailable']: !checked,
    }));
  };

  return (
    <div className="min-h-screen bg-white px-[10px] mb-[72px] md:pb-0 md:px-[40px] font-notoSansJP">
      <div className="max-w-[710px] w-full space-y-6">
        <form onSubmit={handleSubmit}>
          {/* Store Name */}
          <InputField
            label="店名"
            type="text"
            value={formData.storeName}
            onChange={(e) =>
              setFormData({ ...formData, storeName: e.target.value })
            }
            placeholder="店名を入力してください"
            required={true}
          />

          {/* Address */}
          <div>
            <div className="flex items-center">
              <label className="text-[16px] font-[700] text-[#1E1C1C]">
                住所
              </label>
              <span className="ml-[8px] px-1.5 text-[12px] font-normal bg-[#FAD1D6] text-[#A41428] rounded-full">
                必須
              </span>
            </div>
            <div className="p-4 bg-[#EFEFEF] rounded-[5px] space-y-4 mt-[16px] mb-[32px]">
              <div className="grid grid-cols-2 gap-4">
                <SelectField
                  label="都道府県"
                  value={formData.prefecture}
                  onChange={(e) =>
                    setFormData({ ...formData, prefecture: e.target.value })
                  }
                  options={prefectureOptions}
                  bgColor="#FFFFFF"
                />
                <SelectField
                  label="市区町村"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  options={cityOptions}
                  bgColor="#FFFFFF"
                />
              </div>
              <div>
                <div className="text-[14px] font-normal text-[#1E1C1C] ">
                  番地
                </div>
                <input
                  type="text"
                  value={formData.streetAddress}
                  onChange={(e) =>
                    setFormData({ ...formData, streetAddress: e.target.value })
                  }
                  placeholder="例）1-2-3"
                  className="w-full h-[59px] mt-[11px] px-3 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#B900B3] focus:ring-1 focus:ring-[#B900B3] "
                />
              </div>
              <div>
                <div className="text-[14px] font-normal text-[#1E1C1C] ">
                  建物名・部屋番号
                </div>
                <input
                  type="text"
                  value={formData.buildingName}
                  onChange={(e) =>
                    setFormData({ ...formData, buildingName: e.target.value })
                  }
                  placeholder="例）スナックビル402"
                  className="w-full h-[59px] px-3 mt-[11px] bg-white border border-gray-300 rounded focus:outline-none focus:border-[#B900B3] focus:ring-1 focus:ring-[#B900B3]"
                />
              </div>
            </div>
          </div>

          {/* Access */}
          <InputField
            label="アクセス"
            type="text"
            value={formData.access}
            onChange={(e) =>
              setFormData({ ...formData, access: e.target.value })
            }
            placeholder="例）下北沢駅 徒歩5分"
          />

          {/* Business Hours */}
          <div className='mb-[32px]'>
            <label className="text-[14px] font-[400] text-[#1E1C1C] ">
              営業時間
            </label>
            <div className="flex items-center space-x-2 mt-[16px]">
              <div className="relative">
                <select
                  value={formData.openTime}
                  onChange={(e) =>
                    setFormData({ ...formData, openTime: e.target.value })
                  }
                  className="w-full max-w-28 h-[59px] px-[30px] appearance-none bg-[#EFEFEF] border-0 rounded focus:outline-none focus:border-[#B900B3] focus:ring-2 focus:ring-[#B900B3]"
                >
                  {[...Array(24)].map((_, i) => (
                    <option
                      key={i}
                      value={`${i.toString().padStart(2, '0')}:00`}
                    >
                      {i.toString().padStart(2, '0')}:00
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-[0px] top-1 flex items-center pr-3 pointer-events-none">
                  <img src={fieldArrowIcon} alt="fieldArrowIcon" />
                </div>
              </div>
              <span className="text-black font-[700] text-[16px]">〜</span>
              <div className="relative">
                <select
                  value={formData.closeTime}
                  onChange={(e) =>
                    setFormData({ ...formData, closeTime: e.target.value })
                  }
                  className="w-28 h-[59px] px-[30px] bg-[#EFEFEF] border-0 appearance-none rounded focus:outline-none focus:border-[#B900B3] focus:ring-2 focus:ring-[#B900B3]"
                >
                  {[...Array(24)].map((_, i) => (
                    <option
                      key={i}
                      value={`${i.toString().padStart(2, '0')}:00`}
                    >
                      {i.toString().padStart(2, '0')}:00
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-[0px] top-1 flex items-center pr-3 pointer-events-none">
                  <img src={fieldArrowIcon} alt="fieldArrowIcon" />
                </div>
              </div>
            </div>
          </div>

          {/* Closed Days */}
          <InputField
            label="Closed Days"
            type="text"
            value={formData.closedDays}
            onChange={(e) =>
              setFormData({ ...formData, closedDays: e.target.value })
            }
            placeholder="Enter closed days"
          />

          {isPremium && (
            <>
              {/* Payment Methods */}
              <div className='mb-[32px]'>
                <h2 className="text-xl font-medium text-[#1E1C1C]">支払方法</h2>
                <div className="mt-4 p-[16px] md:p-[32px] bg-[#F9F9F9] rounded space-y-[40px]">
                  {/* Cash */}
                  <div>
                    <div className="text-[16px] font-medium text-[#1E1C1C] mb-3">
                      現金
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <CheckBoxField
                        label="可能"
                        name="cashAvailable"
                        checked={formData.cashAvailable}
                        onChange={handleCashChange}
                      />
                      <CheckBoxField
                        label="不可"
                        name="cashNotAvailable"
                        checked={formData.cashNotAvailable}
                        onChange={handleCashChange}
                      />
                    </div>
                  </div>

                  {/* Credit Cards */}
                  <div>
                    <div className="text-[16px] font-medium text-[#1E1C1C] mb-3">
                      クレジットカード
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <CheckBoxField
                        label="VISA"
                        name="visa"
                        checked={formData.creditCards.visa}
                        onChange={() => handleCreditCardChange('visa')}
                      />
                      <CheckBoxField
                        label="Master"
                        name="master"
                        checked={formData.creditCards.master}
                        onChange={() => handleCreditCardChange('master')}
                      />
                      <CheckBoxField
                        label="JCB"
                        name="jcb"
                        checked={formData.creditCards.jcb}
                        onChange={() => handleCreditCardChange('jcb')}
                      />
                      <CheckBoxField
                        label="Amex"
                        name="amex"
                        checked={formData.creditCards.amex}
                        onChange={() => handleCreditCardChange('amex')}
                      />
                      <CheckBoxField
                        label="Diners"
                        name="diners"
                        checked={formData.creditCards.diners}
                        onChange={() => handleCreditCardChange('diners')}
                      />
                    </div>
                  </div>

                  {/* Electronic Money */}
                  <div>
                    <div className="text-[16px] font-medium text-[#1E1C1C] mb-3">
                      電子マネー
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <CheckBoxField
                        label="可能"
                        name="electronicMoneyAvailable"
                        checked={formData.electronicMoneyAvailable}
                        onChange={handleElectronicMoneyChange}
                      />
                      <CheckBoxField
                        label="不可"
                        name="electronicMoneyNotAvailable"
                        checked={formData.electronicMoneyNotAvailable}
                        onChange={handleElectronicMoneyChange}
                      />
                    </div>
                  </div>

                  {/* QR Code Payments */}
                  <div>
                    <div className="text-[16px] font-medium text-[#1E1C1C] mb-3">
                      QRコード決済
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <CheckBoxField
                        label="PayPay"
                        name="paypay"
                        checked={formData.qrPayments.paypay}
                        onChange={() => handleQRPaymentChange('paypay')}
                      />
                      <CheckBoxField
                        label="楽天Pay"
                        name="rakutenPay"
                        checked={formData.qrPayments.rakutenPay}
                        onChange={() => handleQRPaymentChange('rakutenPay')}
                      />
                      <CheckBoxField
                        label="メルペイ"
                        name="merpay"
                        checked={formData.qrPayments.merpay}
                        onChange={() => handleQRPaymentChange('merpay')}
                      />
                      <CheckBoxField
                        label="d払い"
                        name="dPay"
                        checked={formData.qrPayments.dPay}
                        onChange={() => handleQRPaymentChange('dPay')}
                      />
                      <CheckBoxField
                        label="auペイ"
                        name="auPay"
                        checked={formData.qrPayments.auPay}
                        onChange={() => handleQRPaymentChange('auPay')}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Instagram */}
              <InputField
                label="Instagram"
                type="text"
                value={formData.instagram}
                onChange={(e) =>
                  setFormData({ ...formData, instagram: e.target.value })
                }
                placeholder="例）@snack_safari"
              />

              {/* Store Features */}
              <div>
                <div className="flex items-center">
                  <label className="text-[16px] font-[700] text-[#1E1C1C]">
                    お店の特徴
                  </label>
                  <span className="ml-[8px] px-1.5 text-[12px] font-normal bg-[#FAD1D6] text-[#A41428] rounded-full">
                    必須
                  </span>
                </div>
                <textarea
                  value={formData.storeFeatures}
                  onChange={(e) =>
                    setFormData({ ...formData, storeFeatures: e.target.value })
                  }
                  placeholder="例）モダンで落ち着いた広々とした店内、赤を基調とした居心地のよいソファー席・カウンター席をご用意しております。"
                  className="w-full h-[148px] p-4 mt-[16px] bg-[#EFEFEF] border-0 rounded focus:outline-none focus:border-[#B900B3] focus:ring-2 focus:ring-[#B900B3]"
                />
              </div>

              {/* Seating & Facilities */}
              <div className='pt-[48px]'>
                <h2 className="text-xl font-medium text-[#1E1C1C]">
                  ー席・設備
                </h2>

                {/* Number of Seats */}
                <div className="mt-[42px]">
                  <label className="text-[16px] font-[700] text-[#1E1C1C]">
                    席数
                  </label>
                  <InputField
                    type="number"
                    value={formData.seats}
                    onChange={(e) =>
                      setFormData({ ...formData, seats: e.target.value })
                    }
                    placeholder="例）30席"
                    min={0}
                    max={100}
                    step={1}
                  />
                </div>

                {/* Private Rental */}
                <div className="mt-[32px]">
                  <SelectField
                    label="貸切"
                    value={formData.privateRental}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        privateRental: e.target.value,
                      })
                    }
                    options={privateRentalOptions}
                  />
                </div>

                {/* Smoking */}
                <div className="mt-[32px]">
                  <SelectField
                    label="喫煙・禁煙"
                    value={formData.smoking}
                    onChange={(e) =>
                      setFormData({ ...formData, smoking: e.target.value })
                    }
                    options={smokingOptions}
                  />
                </div>

                {/* Karaoke */}
                <div className="mt-[32px]">
                  <SelectField
                    label="カラオケ"
                    value={formData.karaoke}
                    onChange={(e) =>
                      setFormData({ ...formData, karaoke: e.target.value })
                    }
                    options={karaokeOptions}
                  />
                </div>

                {/* Parking */}
                <div className="mt-[32px]">
                  <SelectField
                    label="駐車場"
                    value={formData.parking}
                    onChange={(e) =>
                      setFormData({ ...formData, parking: e.target.value })
                    }
                    options={parkingOptions}
                  />
                </div>
              </div>
            </>
          )}

          {/* Submit Button */}
          <div className="pt-[64px] flex justify-center">
            <button
              type="submit"
              className="relative px-16 py-[18px] w-full max-w-[280px] grid grid-cols-[1fr_auto] items-center border border-[#B900B3] rounded-full text-[14px] font-[700] hover:text-white text-[#B900B3] bg-white hover:bg-[#B900B3] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
            >
              <span className="text-center col-start-1 col-end-2">
                設定の保存
              </span>
              <ArrowRight className="h-5 w-5 col-start-2  absolute right-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StoreInfoForm;
