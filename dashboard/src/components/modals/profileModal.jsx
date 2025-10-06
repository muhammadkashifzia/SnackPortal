import { useState } from 'react';
import { X, Plus, ArrowRight } from 'lucide-react';
import ImageIcon from '../../assets/svgs/card/image.svg';

const ProfileModal = ({ isOpen = true, onClose = () => {} }) => {
  const [formData, setFormData] = useState({
    name: '',
    photo: null,
    characteristics: {
      singer: true,
      cook: true,
      romance: false,
      performer: false,
      healing: false,
      caring: false,
      funny: false,
      party: false,
      calm: false,
      twenties: false,
      english: false,
      sommelier: false,
      dramatic: false,
    },
  });

  const characteristicLabels = {
    singer: '歌うまママ',
    cook: '料理上手ママ',
    romance: '恋バナ好きママ',
    performer: '演気ママ',
    healing: '癒し系ママ',
    caring: '世話焼きママ',
    funny: 'お笑いママ',
    party: 'バリピママ',
    calm: 'おっとりママ',
    twenties: '20代ママ',
    english: '英語OKママ',
    sommelier: 'ソムリエママ',
    dramatic: '波乱万丈ママ',
  };

  const handleCharacteristicChange = (key) => {
    setFormData({
      ...formData,
      characteristics: {
        ...formData.characteristics,
        [key]: !formData.characteristics[key],
      },
    });
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          photo: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 font-notoSansJP">
      <div className="bg-[#F7F7F7] rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="p-4 md:p-6 relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 md:top-6 md:right-6 text-gray-500 hover:text-gray-700"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 md:gap-8">
            {/* Profile Photo Section */}
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center justify-center mb-4 gap-2">
                <img src={ImageIcon} alt="Profile" />
                <span className="font-medium text-[16px]">
                  プロフィール写真
                </span>
              </div>
              <label htmlFor="profile-image-upload" className="cursor-pointer">
                <div className="bg-gray-100 rounded-full w-32 h-32 md:w-48 md:h-48 flex flex-col items-center justify-center mx-auto hover:bg-gray-200 transition-colors mb-4 md:mb-0">
                  {formData.photo ? (
                    <div className="relative w-full h-full rounded-full overflow-hidden">
                      <img
                        src={formData.photo}
                        alt="Profile"
                        className="object-cover w-full h-full"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="text-center text-[16px] font-[500] md:text-[16px] mb-2">
                        写真を追加する
                      </div>
                      <div className="bg-white rounded-full p-2">
                        <Plus className="h-5 w-5 md:h-6 md:w-6 text-gray-500" />
                      </div>
                    </>
                  )}
                </div>
                <input
                  id="profile-image-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>
            </div>

            {/* Form Fields */}
            <div className="space-y-4 md:space-y-6">
              {/* Name Field */}
              <div>
                <div className="flex items-center mb-2">
                  <div className="h-6 w-2 bg-[#B900B3] rounded-full mr-2"></div>
                  <label className="font-medium text-[16px]">名前</label>
                </div>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="名前を入力してください"
                  className="max-w-[311px] h-[40px] px-3 bg-white border-0 rounded focus:outline-none focus:border-[#B900B3] focus:ring-2 focus:ring-[#B900B3]"
                />
              </div>

              {/* Characteristics */}
              <div>
                <div className="flex items-center mb-[24px]">
                  <div className="h-6 w-2 bg-[#B900B3] rounded-full mr-2"></div>
                  <label className="font-medium">特徴</label>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                  {Object.entries(characteristicLabels).map(([key, label]) => (
                    <div key={key} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`modal-${key}`}
                        checked={formData.characteristics[key]}
                        onChange={() => handleCharacteristicChange(key)}
                        className="custom-checkbox"
                      />
                      <label
                        htmlFor={`modal-${key}`}
                        className={`text-[12px] md:text-[14px] ${
                          formData.characteristics[key] ? 'text-[#B900B3]' : ''
                        }`}
                        style={{
                          color: formData.characteristics[key] ? '#B900B3' : '',
                        }}
                      >
                        {label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-4 md:my-6"></div>

          {/* Action Buttons */}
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

          <div className="flex justify-center cursor-pointer underline">
            <p className="text-[#828282] text-[14px] font-[700]">キャンセル</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
