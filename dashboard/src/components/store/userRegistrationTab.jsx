import { useState } from 'react';
import { Pencil, Heart, ArrowRight, Trash2, Plus } from 'lucide-react';
// import Image from 'next/image';
import EditIcon from '../../assets/svgs/tabs/EditIcon.svg';
import UserIcon from '../../assets/svgs/tabs/userIcon.svg';
import ImageIcon from '../../assets/svgs/card/image.svg';
import ProfileModal from '../modals/profileModal';
import ProfileEditing from '../../components/store/ProfileEditing';

const UserRegistrationTab = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaffId, setEditingStaffId] = useState(null);
  const [staffMembers, setStaffMembers] = useState([
    {
      id: 1,
      name: 'りえママ',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsrc8HGmricbUuSej2c6W1P-4plyBj18PsAQ&s',
      tags: [
        '歌うまママ',
        '料理上手ママ',
        '恋バナ好きママ',
        '演気ママ',
        '癒し系ママ',
        '世話焼きママ',
        'お笑いママ',
        'バリピママ',
        'おっとりママ',
        '20代ママ',
        '英語OKママ',
        'ソムリエママ',
        '波乱万丈ママ',
      ],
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
    },
    {
      id: 2,
      name: 'りえママ',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsrc8HGmricbUuSej2c6W1P-4plyBj18PsAQ&s',
      tags: [
        '歌うまママ',
        '料理上手ママ',
        '恋バナ好きママ',
        '演気ママ',
        '癒し系ママ',
        '世話焼きママ',
        'お笑いママ',
        'バリピママ',
        'おっとりママ',
        '20代ママ',
        '英語OKママ',
        'ソムリエママ',
        '波乱万丈ママ',
      ],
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
    },
    {
      id: 3,
      name: 'りえママ',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsrc8HGmricbUuSej2c6W1P-4plyBj18PsAQ&s',
      tags: [
        '歌うまママ',
        '料理上手ママ',
        '恋バナ好きママ',
        '演気ママ',
        '癒し系ママ',
        '世話焼きママ',
        'お笑いママ',
        'バリピママ',
        'おっとりママ',
        '20代ママ',
        '英語OKママ',
        'ソムリエママ',
        '波乱万丈ママ',
      ],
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
    },
  ]);

  const [editingStaff, setEditingStaff] = useState({
    id: 4,
    name: 'りえママ',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsrc8HGmricbUuSej2c6W1P-4plyBj18PsAQ&s',
    tags: [],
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
    setEditingStaff({
      ...editingStaff,
      characteristics: {
        ...editingStaff.characteristics,
        [key]: !editingStaff.characteristics[key],
      },
    });
  };

  const handleEditClick = (staffId) => {
    setEditingStaffId(staffId);
    const staffToEdit = staffMembers.find((staff) => staff.id === staffId);
    setEditingStaff(staffToEdit);
  };

  const handleSave = () => {
    setStaffMembers(
      staffMembers.map((staff) =>
        staff.id === editingStaffId ? editingStaff : staff,
      ),
    );
    setEditingStaffId(null);
  };

  const handleCancel = () => {
    setEditingStaffId(null);
  };

  return (
    <div className="w-full font-notoSansJP pb-[40 px] px-[12px] lg:px-[40px] md:pb-[72px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-[32px] ">
        <h1 className="text-[20px] font-[700] text-[#1E1C1C] whitespace-nowrap">
          ママ（スタッフ）登録一覧
        </h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#1E1C1C] text-white px-3 py-2 rounded flex items-center text-sm w-full sm:w-auto justify-center"
        >
          <Plus className="h-4 w-4 mr-1" />
          新規登録
        </button>
      </div>

      {/* Staff List */}
      <div className="space-y-[16px]">
        {staffMembers.map((staff) => (
          <div
            key={staff.id}
            className="bg-gray-50 px-[20px] lg:px-[40px] py-[32px] rounded-md flex flex-col lg:flex-row items-center md:items-center lg:gap-[69px] relative"
          >
            {editingStaffId === staff.id ? (
              <ProfileEditing
                editingStaff={editingStaff}
                setEditingStaff={setEditingStaff}
                onSave={handleSave}
                onCancel={handleCancel}
              />
            ) : (
              <>
                {/* Image - centered on mobile, left on desktop */}
                <div className="w-[150px] lg:w-[220px] lg:max-w-[220px] h-[150px] lg:h-[220px] rounded-full overflow-hidden flex-shrink-0 mb-[20px] lg:mb-0">
                  <img
                    src={staff.image || '/placeholder.svg'}
                    alt={staff.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 w-full   justify-center items-center h-full">
                  <div className="flex justify-between items-center mb-4 md:mb-[32px]">
                    <div className="flex items-center gap-[8px]">
                      <img src={UserIcon} alt="userIcon" className="w-[20px] h-[20px]" />
                      <span className="font-bold text-[16px] text-[#1E1C1C]">
                        {staff.name}
                      </span>
                    </div>
                    <button
                      onClick={() => handleEditClick(staff.id)}
                      className=" text-[#B900B3] border border-[#B900B3] h-[35px] w-[82px] rounded-md flex items-center justify-center text-sm md:absolute md:top-[16px] md:right-[16px]"
                    >
                      <img src={EditIcon} alt="edit" className="mr-1" />
                      編集
                    </button>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {staff.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-white text-[#B900B3] px-3 py-2 rounded-[5px] font-medium text-sm md:text-[14px]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* New Registration Button */}
      <div className="flex justify-center mt-[48px]">
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-[18px] flex items-center justify-center border border-[#B900B3] rounded-full text-base font-normal text-[#B900B3] bg-white hover:bg-[#F9E6F9] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#B900B3] transition-colors w-64"
        >
          <Plus className="h-4 w-4 mr-1" />
          新規登録する
        </button>
      </div>
      <ProfileModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default UserRegistrationTab;
