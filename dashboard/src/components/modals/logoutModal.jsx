import React from 'react';

const LogoutModal = ({ isOpen, onClose, onLogout }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-md shadow-lg w-full max-w-[361px] mx-4">
        <div className="p-6">
          <h2 className="text-center text-[16px] font-[700] text-[#1E1C1C] mb-4">
            ログアウトしますか？
          </h2>

          <div className="border-t border-gray-200 my-4"></div>

          <div className="flex flex-col space-y-3 mt-[32px]">
            <button
              onClick={onLogout}
              className="w-full py-3 h-[48px] bg-[#FF0000] text-white rounded-[10px] hover:bg-[#D92C20] transition-colors text-[15px]"
            >
              ログアウトする
            </button>

            <button
              onClick={onClose}
              className="w-full text-[#FF0000] hover:underline pb-[24px]"
            >
              キャンセル
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
