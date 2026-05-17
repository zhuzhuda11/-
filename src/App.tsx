import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Technology from './pages/Technology';
import Pipeline from './pages/Pipeline';
import NewsDetail from './pages/NewsDetail';
import NewsPublications from './pages/NewsPublications';
import AboutCareers from './pages/AboutCareers';
import ScrollToTop from './components/ScrollToTop';
import ParticlesBackground from './components/effects/ParticlesBackground';
import TechnologyBackground from './components/effects/TechnologyBackground';

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter>
        <ScrollToTop />
        <ParticlesBackground global />
        <TechnologyBackground />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="technology" element={<Technology />} />
            <Route path="pipeline" element={<Pipeline />} />
            <Route path="news/:id" element={<NewsDetail />} />
            <Route path="news-publications" element={<NewsPublications />} />
            <Route path="about-careers" element={<AboutCareers />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </I18nextProvider>
  );
}

export default App;
