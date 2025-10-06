import * as Yup from 'yup';

export const AccountSchema = Yup.object().shape({
  nameKanji: Yup.string()
    .required('漢字名前は必須です')
    .matches(/^[\u4e00-\u9faf]+$/, '有効な漢字を入力してください'),
  nameFurigana: Yup.string()
    .required('フリガナは必須です')
    .matches(
      /^[\u30a0-\u30ff\u3040-\u309f]+$/,
      '有効なフリガナを入力してください',
    ),
  email: Yup.string()
    .email('有効なメールアドレスを入力してください')
    .required('メールアドレスは必須です'),
  password: Yup.string()
    .min(8, 'パスワードは8文字以上必要です')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]/,
      '大文字、小文字、数字を含めてください',
    ),
  emailNotifications: Yup.string().required('配信設定は必須です'),
});

export const SupportSchema = Yup.object().shape({
  lastName: Yup.string().required('姓は必須です'),
  // .matches(/^[ぁ-んァ-ン一-龯々]+$/, '日本語で入力してください'),
  firstName: Yup.string().required('名は必須です'),
  // .matches(/^[ぁ-んァ-ン一-龯々]+$/, '日本語で入力してください'),
  email: Yup.string()
    .email('有効なメールアドレスを入力してください')
    .required('メールアドレスは必須です'),
  inquiry: Yup.string()
    .required('お問い合わせ内容は必須です')
    .min(10, '10文字以上で入力してください'),
});
