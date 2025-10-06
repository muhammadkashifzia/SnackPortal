import { useState } from 'react';
import { ArrowRight, CreditCard, HelpCircle } from 'lucide-react';
import PaymentIcon from '../../assets/svgs/payment.svg';
import AmericanIcon from '../../assets/svgs/payment/americanIcon.svg';
import DinnerIcon from '../../assets/svgs/payment/dinner.svg';
import JsbIcon from '../../assets/svgs/payment/jsbIcon.svg';
import MasterIcon from '../../assets/svgs/payment/masterIcon.svg';
import VisaIcon from '../../assets/svgs/payment/visaIcon.svg';
import QuestionMarkIcon from '../../assets/svgs/payment/questionMarkIcon.svg';

const PaymentMethods = () => {
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    securityCode: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ paymentMethod, formData });
  };

  return (
    <div className="min-h-screen bg-white py-8  font-notoSansJP">
      <div className="w-auto px-[16px] md:px-0">
        {/* Header */}
        <div className="flex items-center mb-8 gap-[10px]">
          <img
            src={PaymentIcon}
            alt="Payment Icon"
            className="w-[24px] h-[24px]"
            style={{
              filter:
                'brightness(0) saturate(100%) invert(11%) sepia(96%) saturate(5069%) hue-rotate(300deg) brightness(90%) contrast(101%)',
            }}
          />

          <h1 className="text-[24px] font-[700] text-[#B900B3]">決済方法</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Current Payment Method */}
          <div>
            <h2 className="text-[16px] font-[700] text-[#1E1C1C] mb-3">
              現在の決済方法
            </h2>
            <div className="bg-[#F7F5F5] p-5 rounded">
              <p className="text-[#1E1C1C]">
                クレジットカード（************1234 / 有効期限 12/25）
              </p>
            </div>
          </div>

          {/* Change Payment Method */}
          <div>
            <h2 className="text-[16px] font-[700] text-[#1E1C1C] mb-3">
              決済方法の変更
            </h2>

            {/* Credit Card Option */}
            <div className="bg-[#F7F5F5] px-[16px] md:px-[24px] pt-[24px] pb-[32px] rounded-[5px] mb-[32px]">
              <div className="flex items-center mb-[16px]">
                <div className="relative flex items-center">
                  <input
                    type="radio"
                    id="creditCard"
                    name="paymentMethod"
                    value="creditCard"
                    checked={paymentMethod === 'creditCard'}
                    onChange={() => setPaymentMethod('creditCard')}
                    className={`h-5 w-5 appearance-none rounded-full border-2 border-gray-300 
                      ${paymentMethod === 'creditCard' ? 'border-[#B900B3] bg-[#B900B3]' : ''} 
                      focus:ring-2 focus:ring-[#B900B3]`}
                    style={{
                      color: '#B900B3',
                      '--tw-ring-color': '#B900B3',
                    }}
                  />
                  <label
                    htmlFor="creditCard"
                    className="ml-[10px] text-[15px] font-[500] text-[#1E1C1C]"
                  >
                    クレジットカード
                  </label>
                </div>
              </div>

              {paymentMethod === 'creditCard' && (
                <div className="bg-white px-[16px] md:px-[24px] pt-[30px] pb-[32px]">
                  <div>
                    {/* Card Logos */}
                    <div className="flex space-x-3 mb-[16px]">
                      <img src={VisaIcon} alt="Visa Icon" />
                      <img src={MasterIcon} alt="Master Icon" />
                      <img src={AmericanIcon} alt="American Icon" />
                      <img src={JsbIcon} alt="Jsb Icon" />
                      <img src={DinnerIcon} alt="Dinner Icon" />
                    </div>

                    {/* Card Description */}
                    <p className="text-[12px] font-[400] text-gray-600">
                      Visa、Mastercard、JCB、American Express、Diners
                      Clubのいずれかの国際ブランドが付いたクレジットカードをご利用いただけます。
                    </p>

                    {/* Card Form */}
                    <div className="bg-[#F7F5F5] py-[6] px-3 md:p-6 space-y-[32px] rounded-[5px] mt-[24px]">
                      <div>
                        <div className="flex items-center mb-2 gap-[8px]">
                          <div className="flex gap-[4px] items-center">
                            <label
                              htmlFor="cardNumber"
                              className="text-sm font-normal text-[#1E1C1C]"
                            >
                              カード番号
                            </label>
                            <span className="ml-1 px-1.5 py-0.5 text-[10px] font-normal bg-[#FAD1D6] text-[#A41428] rounded-full w-[41px] h-[16px] flex justify-center items-center">
                              必須
                            </span>
                          </div>
                          <button type="button" className="ml-1">
                            <img
                              src={QuestionMarkIcon}
                              alt="Question Mark Icon"
                            />
                          </button>
                        </div>
                        <input
                          type="text"
                          id="cardNumber"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleChange}
                          placeholder="0000000000000000（数字ハイフンなし）"
                          className="w-full max-w-[311px] h-[40px] px-4 bg-white rounded-[5px] border-[1px] border-[#464646] focus:outline-none focus:border-[#B900B3] focus:ring-1 focus:ring-[#B900B3]"
                        />
                      </div>
                      <div>
                        <div className="flex items-center mb-2 gap-[8px]">
                          <div className="flex gap-[4px] items-center">
                            <label
                              htmlFor="cardNumber"
                              className="text-sm font-normal text-[#1E1C1C]"
                            >
                              有効期限
                            </label>
                            <span className="ml-1 px-1.5 py-0.5 text-[10px] font-normal bg-[#FAD1D6] text-[#A41428] rounded-full w-[41px] h-[16px] flex justify-center items-center">
                              必須
                            </span>
                          </div>
                          <button type="button" className="ml-1">
                            <img
                              src={QuestionMarkIcon}
                              alt="Question Mark Icon"
                            />
                          </button>
                        </div>
                        <input
                          type="text"
                          id="expiryDate"
                          name="expiryDate"
                          value={formData.expiryDate}
                          onChange={handleChange}
                          placeholder="MM/YY"
                          className="w-full max-w-[223px] h-12 px-4 bg-white border-[1px] border-[#464646] rounded focus:outline-none focus:border-[#B900B3] focus:ring-1 focus:ring-[#B900B3]"
                        />
                      </div>
                      <div>
                        <div className="flex items-center mb-2 gap-[8px]">
                          <div className="flex gap-[4px] items-center">
                            <label
                              htmlFor="cardNumber"
                              className="text-sm font-normal text-[#1E1C1C]"
                            >
                              セキュリティコード
                            </label>
                            <span className="ml-1 px-1.5 py-0.5 text-[10px] font-normal bg-[#FAD1D6] text-[#A41428] rounded-full w-[41px] h-[16px] flex justify-center items-center">
                              必須
                            </span>
                          </div>
                          <button type="button" className="ml-1">
                            <img
                              src={QuestionMarkIcon}
                              alt="Question Mark Icon"
                            />
                          </button>
                        </div>
                        <input
                          type="text"
                          id="securityCode"
                          name="securityCode"
                          value={formData.securityCode}
                          onChange={handleChange}
                          placeholder="3桁または4桁の番号"
                          className="w-full max-w-[223px] h-12 px-4 bg-white border-[1px] border-[#464646] rounded focus:outline-none focus:border-[#B900B3] focus:ring-1 focus:ring-[#B900B3]"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-[40px] sm:space-y-0 mt-[20px]">
                      <div className="w-full sm:w-auto">
                        <button
                          type="submit"
                          className="relative w-full sm:w-auto sm:px-[61px] px-4 py-[10px] grid grid-cols-[1fr_auto] items-center border border-[#B900B3] text-[14px] font-[700] hover:text-white text-[#B900B3] bg-white hover:bg-[#B900B3] focus:outline-none focus:ring-2  transition-colors rounded-[5px]"
                        >
                          <span className="text-center col-start-1 col-end-2">
                            カード情報を保存
                          </span>
                          <ArrowRight className="h-5 w-5 col-start-2 absolute right-4" />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="w-full sm:w-auto text-[14px] font-[700] text-[#1E1C1C] sm:px-0 px-4 py-[10px] sm:py-0 text-center"
                      >
                        キャンセル
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bank Transfer Option */}
            <div className="bg-[#F7F5F5] pt-[24px] px-[16px] md:px-[32px] pb-[48px] rounded">
              <div className="flex items-center">
                <div className="relative flex items-center">
                  <input
                    type="radio"
                    id="bankTransfer"
                    name="paymentMethod"
                    value="bankTransfer"
                    checked={paymentMethod === 'bankTransfer'}
                    onChange={() => setPaymentMethod('bankTransfer')}
                    className={`h-5 w-5 appearance-none rounded-full border-2 border-gray-300
                      ${paymentMethod === 'bankTransfer' ? 'border-[#B900B3] bg-[#B900B3]' : ''}
                      focus:ring-2 focus:ring-[#B900B3]`}
                    style={{
                      color: '#B900B3',
                      '--tw-ring-color': '#B900B3',
                    }}
                  />
                  <label
                    htmlFor="bankTransfer"
                    className="ml-2 text-[15px] font-[500] text-[#1E1C1C]"
                  >
                    銀行振込
                  </label>
                </div>
              </div>

              {paymentMethod === 'bankTransfer' && (
                <div className="ml-2 mt-[24px]">
                  <p className="text-sm text-gray-600">
                    メールにてご請求書を送付させて頂きますので、そちらに記載の指定口座にお振込をお願い致します。
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-[24px] pb-4">
            <div className="flex justify-center">
              <button
                type="submit"
                className="relative px-16 py-[18px] w-full max-w-[280px] grid grid-cols-[1fr_auto] items-center border border-[#B900B3] rounded-full text-[14px] font-[700] hover:text-white text-[#B900B3] bg-white hover:bg-[#B900B3] focus:outline-none    transition-colors"
              >
                <span className="text-center col-start-1 col-end-2">
                  更新する
                </span>
                <ArrowRight className="h-5 w-5 col-start-2 absolute right-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentMethods;
