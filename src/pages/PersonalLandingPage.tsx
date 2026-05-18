import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { HeroView, type HeroModel } from '../components/Hero/HeroView';
import { TrendingUp, Users, MonitorSmartphone } from 'lucide-react';
import { NotFoundPage } from './NotFoundPage';
import { LoadingScreen } from './LoadingScreen';

// Import các phần còn lại của trang web
import { Navbar } from '../components/Navbar';
import { Problem } from '../components/Sections/Problem';
import { Solution } from '../components/Sections/Solution';
import { HowItWorks } from '../components/Sections/HowItWorks';
import { Testimonials } from '../components/Sections/Testimonials';
import { CTA } from '../components/Sections/CTA';
import { Footer } from '../components/Footer';
import { Particles } from '../components/Particles';
import { useScrollAnimations } from '../useScrollAnimations';

/* ─── API response type ─── */
interface LandingPageData {
  slug: string;
  fullName: string;
  avatarUrl: string | null;
  content: string | null;
  phoneNumber: string | null;
  zaloUrl: string | null;
  referralLink: string | null;
}

interface ApiResponse {
  status: boolean;
  message: string;
  result: LandingPageData | null;
}

/* ─── API base URL ─── */
const API_BASE = import.meta.env.VITE_API_URL || '';

/* ─── Map API data → HeroModel ─── */
function toHeroModel(data: LandingPageData): HeroModel {
  return {
    name: data.fullName || 'Thành viên Univision',
    title: 'Đại diện phát triển thị trường UNIVISION',
    personImage: data.avatarUrl || '/banner/women.png',
    quote:
      data.content ||
      'Tôi đã tìm thấy cơ hội tuyệt vời cùng Univision Global. Hãy kết nối với tôi để cùng nhau phát triển!',
    quoteHighlight: 'Univision Global',
    features: [
      { icon: TrendingUp, title: 'Tự do thời gian', highlight: 'thu nhập từ 20 triệu/tháng' },
      { icon: Users, title: 'Đào tạo bài bản', highlight: 'phát triển mỗi ngày' },
      { icon: MonitorSmartphone, title: 'Dùng công nghệ', highlight: 'kinh doanh online hiệu quả' },
    ],
    cta: {
      motivationLine1: '"Hành trình phía trước,',
      motivationLine2: 'tôi đồng hành cùng bạn"',
      hotlineLabel: 'HOTLINE',
      hotlineNumber: data.phoneNumber || '0901.234.567',
      qrLabel: data.zaloUrl ? 'ZALO TƯ VẤN' : 'QUÉT MÃ QR NGAY',
      qrSubtext: 'Kết nối để được tư vấn\nvà hỗ trợ nhanh nhất!',
      qrUrl: data.zaloUrl || data.referralLink || 'https://univision-global.onrender.com',
    },
  };
}

function PersonalLandingPageContent({ data }: { data: LandingPageData }) {
  useScrollAnimations(); // Kích hoạt animation khi cuộn trang sau khi DOM đã render

  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      <Particles />
      <Navbar />
      <main>
        {/* Render phần Hero được cá nhân hoá bằng data từ API */}
        <HeroView model={toHeroModel(data)} />
        
        {/* Render toàn bộ các phần còn lại của Univision Global */}
        <Problem />
        <Solution />
        <HowItWorks />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

/* ─── PersonalLandingPage: Route handler + fetch ─── */
export function PersonalLandingPage() {
  const { slug } = useParams<{ slug: string }>();
  const [data, setData] = useState<LandingPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchData() {
      try {
        const res = await fetch(`${API_BASE}/PublicLandingPage/Get/${slug}`, {
          signal: controller.signal,
        });

        if (res.status === 404) {
          setNotFound(true);
          setLoading(false);
          return;
        }

        const json: ApiResponse = await res.json();

        if (!json.status || !json.result) {
          setNotFound(true);
        } else {
          setData(json.result);
          // SEO: Update document title
          document.title = `${json.result.fullName} | Univision Global`;
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }

    fetchData();

    // AbortController cleanup — prevent memory leak on fast navigation
    return () => controller.abort();
  }, [slug]);

  if (loading) return <LoadingScreen />;
  if (notFound || !data) return <NotFoundPage />;

  return <PersonalLandingPageContent data={data} />;
}
