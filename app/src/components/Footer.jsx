import Image from 'next/image';
export default function Footer() {
  return (
    <footer className="bg-[#B900B3] text-white pt-[48px] md:pt-[64px] pb-[40px] md:pb-[59px]">
      <div className="container mx-auto flex flex-col md:flex-row gap-x-[80px] gap-y-[40px] text-sm px-[16px] flex-wrap">
        <Image
          src="/assets/svg/logo02.svg"
          alt="スナックサファリ"
          className="w-full max-w-[182px] md:max-w-[242px] mx-auto h-[64px] md:mx-0 md:h-[85px] object-cover"
          width={500}
          height={400}
        />
        <div>
          <h3 className="font-bold mb-[16px] text-[16px]">スナックを探す</h3>
          <ul className="space-y-[0px] md:space-y-[12px] text-[14px] font-normal gap-x-[24px] flex md:block">
            <li>− スナック検索</li>
            <li>− 地図から検索</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-[16px] text-[16px]">会員機能（無料）</h3>
          <ul className="space-y-[0px] md:space-y-[12px] text-[14px] font-normal gap-x-[24px] gap-y-[12px]  md:block grid grid-cols-2 md:grid-cols-1">
            <li>− 気になるスナック</li>
            <li>− 行ったスナック</li>
            <li>− お気に入りママ</li>
            <li>− ボトルキープ</li>
          </ul>
        </div>
        <div className="flex gap-[80px]">
          <div>
            <h3 className="font-bold mb-[10px] text-[16px]">お知らせ</h3>
            <ul className="space-y-[10px] text-[15px] font-bold">
              <li>グッズ</li>
              <li>よくある質問</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-[10px] text-[15px]">
              スナックマガジン
            </h3>
            <ul className="space-y-[10px] text-[15px] font-bold">
              <li>店舗登録</li>
              <li>お問い合わせ</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container mx-auto mt-[40px] md:mt-[112px] flex flex-col md:flex-row items-start  md:justify-between md:items-center text-xs text-white gap-[64px] md:gap-4 px-[16px]">
        <div className="flex gap-[16px] md:gap-[24px]  flex-col md:flex-row justify-between">
          <span className="text-[12px] font-normal">
            特定商取引法に基づく表示
          </span>
          <span className="text-[12px] font-normal">利用規約</span>
          <span className="text-[12px] font-normal">プライバシーポリシー</span>
        </div>
        <div className="flex gap-y-[32px] gap-x-[57px] w-full md:w-[37%] justify-center flex-col md:flex-row items-center">
          <div className="flex items-center gap-[24px] md:gap-[28px] text-xl">
            <Image
              src="/assets/svg/icon_x_white.svg"
              alt="x"
              width={20}
              height={20}
              className="w-[20px] h-[20px] cursor-pointer"
            />

            <Image
              src="/assets/svg/icon_instagram_white.svg"
              alt="instagram"
              width={20}
              height={20}
              className="w-[20px] h-[20px] cursor-pointer"
            />

            <Image
              src="/assets/svg/icon_facebook_white.svg"
              alt="facebook"
              width={20}
              height={20}
              className="w-[20px] h-[20px] cursor-pointer"
            />
          </div>
          <div className="font-light text-[12px]">© SNACK SAFARI</div>
        </div>
      </div>
    </footer>
  );
}
