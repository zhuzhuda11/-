import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  zh: {
    translation: {
      'nav.home': '首页',
      'nav.technology': '核心技术',
      'nav.pipeline': '管线',
      'nav.news': '新闻',
      'nav.publications': '出版物',
      'nav.about': '关于公司',
      'nav.careers': '招贤纳士',
      'nav.contact': '联系我们',
      'hero.tag': '前沿科技 驱动创新',
      'hero.heading': '以数字生命技术\n洞察生命规律',
      'footer.rights': '© 2026 哲源科技(北京)有限公司',
    }
  },
  en: {
    translation: {
      'nav.home': 'Home',
      'nav.technology': 'Technology',
      'nav.pipeline': 'Pipeline',
      'nav.news': 'News',
      'nav.publications': 'Publications',
      'nav.about': 'About',
      'nav.careers': 'Careers',
      'nav.contact': 'Contact',
      'hero.tag': 'Frontier Tech Drives Innovation',
      'hero.heading': 'Uncovering the Laws of Life\nwith Digital Life Technology',
      'footer.rights': '© 2026 Phil Rivers Technology (Beijing) Co., Ltd.',
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'zh',
  fallbackLng: 'zh',
  interpolation: { escapeValue: false },
});

export default i18n;
