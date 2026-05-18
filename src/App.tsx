import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MarketingPage } from './pages/MarketingPage';
import { PersonalLandingPage } from './pages/PersonalLandingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import './animations.css';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Marketing landing page (trang chủ) */}
        <Route path="/" element={<MarketingPage />} />

        {/* Personal landing page: /u/:slug */}
        <Route path="/u/:slug" element={<PersonalLandingPage />} />

        {/* 404 catch-all */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}