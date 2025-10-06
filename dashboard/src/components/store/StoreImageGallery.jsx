import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import Edit from '../../assets/svgs/card/pen.svg';
import ImageIcon from '../../assets/svgs/card/image.svg';

const StoreImageGallery = ({ images, onChange }) => {
  const fileInputRef = useRef(null);

  const handleImageUpload = (index) => {
    fileInputRef.current.click();
    fileInputRef.current.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const updatedImages = [...images];
          updatedImages[index] = {
            ...updatedImages[index],
            url: event.target.result,
          };
          onChange(updatedImages);
        };
        reader.readAsDataURL(file);
      }
    };
  };

  const handleEditImage = (index) => {  
    fileInputRef.current.click();
    fileInputRef.current.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const updatedImages = [...images];
          updatedImages[index] = {
            ...updatedImages[index],
            url: event.target.result,
          };
          onChange(updatedImages);
        };
        reader.readAsDataURL(file);
      }
    };
  };

  return (
    <div className="bg-gray-100 pt-6 pb-2  font-notoSansJP rounded-[10px]">
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        className="hidden"
      />
      <div className="relative w-full mx-auto sm:px-6">
        <Swiper
          modules={[Navigation, Pagination, Scrollbar]}
          spaceBetween={16}
          slidesPerView={1}
          centeredSlides={false}
          watchSlidesProgress={true}
          scrollbar={{
            hide: false,
            draggable: true,
            snapOnRelease: true,
          }}
          loop={false}
          preventInteractionOnTransition={true}
          touchRatio={1}
          touchAngle={45}
          touchStartPreventDefault={false}
          touchMoveStopPropagation={false}
          touchReleaseOnEdges={true}
          resistance={true}
          resistanceRatio={0.85}
          breakpoints={{
            640: {
              slidesPerView: 1.5,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 1.2,
              spaceBetween: 16,
            },
            1024: {
              slidesPerView: 1.5,
              spaceBetween: 24,
            },
            1280: {
              slidesPerView: 2.8,
              spaceBetween: 24,
            },
            1500: {
              slidesPerView: 3.4,
              spaceBetween: 24,
            },
            1800: {
              slidesPerView: 5.2,
              spaceBetween: 24,
            },
          }}
          className="w-full h-full overflow-x-hidden"
        >
          {images.map((image, index) => (
            <SwiperSlide key={image.id} className="group pb-4">
              <div className="flex items-center gap-1 group-hover:text-[#b900b3]  rounded-md pb-[10px] text-[14px] font-[500] z-10">
                <img src={ImageIcon} alt="ImageIcon" />
                {index === 0 ? '1枚目（メイン画像）' : `${index + 1}枚目`}
              </div>
              <div className="w-full h-[186px] mx-auto relative">
                <div className="border-dashed border-[2px] border-spacing-[7px] border-gray-300 rounded-[10px]  overflow-hidden relative w-full h-full">  
                  {image.url ? (
                    <>
                      <img
                        src={image.url}
                        alt={`Store image ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
                        onClick={() => handleEditImage(index)}
                      >
                        <img src={Edit} alt="edit icon" />
                      </button>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full ">
                      <button
                        className="flex flex-col items-center justify-center w-full h-full p-4 transition-colors   bg-white hover:bg-[#B900B3] hover:text-white group"
                        onClick={() => handleImageUpload(index)}
                      >
                        <span className="text-[14px] sm:text-[500] font-[500] mb-2">
                          画像を追加する
                        </span>
                        <div className="w-8 h-8 flex items-center justify-center rounded-full   group-hover:bg-white group-hover:text-[#B900B3]">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 4v16m8-8H4"
                            />
                          </svg>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default StoreImageGallery;
