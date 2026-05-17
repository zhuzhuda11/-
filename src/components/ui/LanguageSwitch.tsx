import { useTranslation } from 'react-i18next';

export default function LanguageSwitch() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'zh' ? 'en' : 'zh';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="px-3 py-1.5 text-sm font-medium text-white/80 hover:text-white border border-white/30 rounded-lg hover:border-white/50 transition-all"
    >
      {i18n.language === 'zh' ? 'EN' : '中文'}
    </button>
  );
}