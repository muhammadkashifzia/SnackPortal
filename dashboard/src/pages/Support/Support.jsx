import { useState } from 'react';
import { ArrowRight, MessageCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SupportForm from '../../components/support/SupportForm';
import SupportReview from '../../components/support/SupportReview';
import Success from '../../components/support/Success';
import SupportIcon from '../../assets/svgs/chat.svg';

const Support = () => {
  const [formData, setFormData] = useState({
    nameKanji: '',
    nameKana: '',
    email: '',
    inquiry: '',
  });

  const [step, setStep] = useState('form');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep('confirmation');
    window.scrollTo(0, 0);
  };

  const handleConfirmSubmit = () => {
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    // Show success page
    setStep('success');
    window.scrollTo(0, 0);
  };

  const handleEdit = () => {
    setStep('form');
    window.scrollTo(0, 0);
  };

  const resetForm = () => {
    setFormData({
      nameKanji: '',
      nameKana: '',
      email: '',
      inquiry: '',
    });
    setStep('form');
  };

  return (
    <div className="min-h-screen bg-white pt-[48px] font-notoSansJP">
      <div className="max-w-3xl px-[16px] md:px-0">
        {/* Header */}
        <div className="flex items-center mb-[35px] gap-3 ">
          <img
            src={SupportIcon}
            alt="Support Icon"
            className="w-6 h-6"
            style={{
              filter:
                'brightness(0) saturate(100%) invert(11%) sepia(96%) saturate(5069%) hue-rotate(300deg) brightness(90%) contrast(101%)',
            }}
          />
          <h1 className="text-[24px] font-[700] text-[#B900B3]">サポート</h1>
        </div>

        {step === 'form' && (
          <SupportForm
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
          />
        )}

        {step === 'confirmation' && (
          <SupportReview
            formData={formData}
            handleConfirmSubmit={handleConfirmSubmit}
            handleBack={handleEdit}
          />
        )}
      </div>
      <div className="flex items-center justify-center">
        {step === 'success' && <Success />}
      </div>
    </div>
  );
};

export default Support;
