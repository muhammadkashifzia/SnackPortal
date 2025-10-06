import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import ProfileIcon from '../../assets/svgs/profile.svg';
import fieldArrowIcon from '../../assets/svgs/fieldArrowIcon.svg';
import InputField from '../../components/common/InputField';
import { AccountSchema } from '../../utils/validationSchemas';

const AccountSettings = () => {
  const formik = useFormik({
    initialValues: {
      nameKanji: '',
      nameFurigana: '',
      email: 'snack@gmail.com',
      password: '',
      emailNotifications: '配信する',
    },
    AccountSchema,
    onSubmit: (values) => {
      console.log('Form submitted:', values);
      // Handle form submission here
    },
  });

  return (
    <div className="min-h-screen bg-white pb-8 pt-[48px] font-notoSansJP">
      <div className="max-w-3xl px-[16px] md:px-0">
        {/* Header */}
        <div className="flex items-center mb-[40px] gap-2">
          <img
            src={ProfileIcon}
            alt="Profile Icon"
            className="w-6 h-6"
            style={{
              filter:
                'brightness(0) saturate(100%) invert(11%) sepia(96%) saturate(5069%) hue-rotate(300deg) brightness(90%) contrast(101%)',
            }}
          />
          <h1 className="text-[20px] font-[700] text-[#B900B3]">
            アカウント設定
          </h1>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-[8px]">
          {/* Name Fields */}
          <div>
            <label className="block text-[16px] font-[500] text-[#1E1C1C] mb-[24px]">
              お名前（店舗担当者名）
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 settingInputFields">
              <InputField
                label="漢字"
                type="text"
                name="nameKanji"
                value={formik.values.nameKanji}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="例）田中 花子"
                error={formik.touched.nameKanji && formik.errors.nameKanji}
              />
              <InputField
                label="フリガナ"
                type="text"
                name="nameFurigana"
                value={formik.values.nameFurigana}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="例）タナカ ハナコ"
                error={
                  formik.touched.nameFurigana && formik.errors.nameFurigana
                }
              />
            </div>
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-[16px] font-[500] text-[#1E1C1C] ">
              登録中メールアドレス
            </label>
            <InputField
              type="email"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && formik.errors.email}
              required
            />
          </div>

          {/* Password Field */}
          <div>
            <div className='flex justify-between items-center'>
            <label className="block text-[16px] font-[500] text-[#1E1C1C] ">
              パスワード
            </label>
            <label className="block text-[14px] font-[400] text-[#1E1C1C]  underline">
            パスワード変更はこちら
            </label>
            </div>


            <InputField
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="新しいパスワードを入力"
              error={formik.touched.password && formik.errors.password}
            />
          </div>

          {/* Email Notifications */}
          <div>
            <label className="block text-[16px] font-[500] text-[#1E1C1C] mb-2">
              メール配信通知
            </label>
            <div className="relative max-w-full md:max-w-[384px]">
              <select
                name="emailNotifications"
                value={formik.values.emailNotifications}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full h-[59px] px-4 bg-[#EFEFEF] border-0 rounded appearance-none focus:outline-none focus:border-[#B900B3] focus:ring-2 focus:ring-[#B900B3] pr-10"
              >
                <option value="配信する">配信する</option>
                <option value="配信しない">配信しない</option>
              </select>
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                <img
                  src={fieldArrowIcon}
                  alt="dropdown arrow"
                  className="w-4 h-4"
                />
              </div>
              {formik.touched.emailNotifications &&
                formik.errors.emailNotifications && (
                  <p className="text-red-500 text-sm mt-1">
                    {formik.errors.emailNotifications}
                  </p>
                )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-[56px] pb-4">
            <div className="flex justify-center">
              <button
                type="submit"
                className="relative px-16 py-[18px] w-full max-w-[280px] grid grid-cols-[1fr_auto] items-center border border-[#B900B3] rounded-full text-[14px] font-[700] hover:text-white text-[#B900B3] bg-white hover:bg-[#B900B3] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors"
                disabled={formik.isSubmitting || !formik.isValid}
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

export default AccountSettings;
