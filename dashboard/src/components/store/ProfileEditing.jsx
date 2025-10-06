import React, { useState } from 'react';
import { ArrowRight, Trash2 } from 'lucide-react';
import ImageIcon from '../../assets/svgs/card/image.svg';
import EditIcon from '../../assets/svgs/tabs/EditIcon.svg';
import ProfileModal from '../modals/profileModal';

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

const ProfileEditing = ({
  editingStaff,
  setEditingStaff,
  onSave,
  onCancel,
}) => {
  // Move useState to the top level of the component
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCharacteristicChange = (key) => {
    // No useState here, just use the already defined state
    if (isModalOpen) {
      setIsModalOpen(false);
    }

    setEditingStaff({
      ...editingStaff,
      characteristics: {
        ...editingStaff.characteristics,
        [key]: !editingStaff.characteristics[key],
      },
    });
  };

  const handleDelete = () => {
    if (window.confirm('このスタッフを削除してもよろしいですか？')) {
      // Handle delete logic here
      onCancel();
    }
  };

  return (
    <div className="w-full font-notoSansJP">
      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6">
        {/* Profile Photo Section */}
        <div className="flex flex-col items-center">
          <div className="text-[16px] font-medium mb-2 flex items-center">
            <div className="h-5 w-5 text-white flex items-center justify-center rounded-sm mr-1 text-xs">
              <img src={ImageIcon} alt="ImageIcon" />
            </div>
            プロフィール写真
          </div>
          <div className="relative w-32 h-32 md:w-[220px] md:h-[220px] rounded-full overflow-hidden">
            <img
              src={editingStaff.image || '/placeholder.svg'}
              alt={editingStaff.name}
              className="object-cover w-full h-full"
            />
          </div>
          <button className="text-[#B900B3] text-sm text-center w-full mt-2">
            変更する
          </button>
        </div>

        {/* Form Fields */}
        <div className="flex-1">
          {/* Name field */}
          <div className="mb-6">
            <div className="flex items-center">
              <div className="h-6 w-2 bg-[#B900B3] inline-block mr-2 rounded-full"></div>
              <label className="text-[16px] font-medium text-[#1E1C1C]">
                名前
              </label>
            </div>
            <input
              type="text"
              value={editingStaff.name}
              onChange={(e) =>
                setEditingStaff({ ...editingStaff, name: e.target.value })
              }
              className="w-full md:max-w-[311px] h-12 px-3 mt-2 bg-white border-0 rounded-[5px] focus:outline-none focus:border-[#B900B3] focus:ring-2 focus:ring-[#B900B3]"
            />
          </div>

          {/* Characteristics */}
          <div>
            <div className="flex items-center">
              <div className="h-6 w-2 bg-[#B900B3] rounded-full inline-block mr-2"></div>
              <label className="text-[16px] font-medium text-[#1E1C1C]">
                特徴
              </label>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 md:mt-6">
              {Object.entries(characteristicLabels).map(([key, label]) => (
                <div key={key} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={key}
                    checked={editingStaff.characteristics[key]}
                    onChange={() => handleCharacteristicChange(key)}
                    className="custom-checkbox"
                  />
                  <label
                    htmlFor={key}
                    className={`text-[12px] md:text-[14px]  ${
                      editingStaff.characteristics[key]
                        ? 'text-[#B900B3] font-medium'
                        : 'text-gray-700'
                    }`}
                  >
                    {label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-col items-center gap-4 mt-8">
            <button
              onClick={onSave}
              className="w-full sm:w-auto px-4 md:px-[46px] py-3 md:py-[18px] flex items-center justify-center border border-[#B900B3] rounded-full text-base font-normal text-white bg-[#B900B3] hover:bg-[#A1009B] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#B900B3] transition-colors"
            >
              <img
                src={EditIcon}
                alt="edit"
                className="mr-1"
                style={{ filter: 'brightness(0) saturate(100%) invert(100%)' }}
              />
              更新する
              <ArrowRight className="ml-2 h-5 w-5" color="#FFFFFF" />
            </button>

            <button
              onClick={onCancel}
              className="w-full sm:w-auto px-4 md:px-[59px] py-3 md:py-[18px] border border-gray-300 rounded-full text-base font-normal text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 transition-colors"
            >
              キャンセル
            </button>

            <button
              onClick={handleDelete}
              className="text-[#FF0000] flex items-center underline"
            >
              <Trash2 className="h-4 w-4 mr-1" />
              削除する
            </button>
          </div>
        </div>
      </div>
      <ProfileModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default ProfileEditing;
