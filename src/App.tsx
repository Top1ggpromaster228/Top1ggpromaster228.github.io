import { LocaleProvider, useLocale } from './i18n/LocaleContext';
import { RouteProvider, useRoute } from './router/RouterContext';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { ReservationProvider } from './context/ReservationContext';
import { TakeawayProvider } from './context/TakeawayContext';
import { SiteDataProvider } from './context/SiteDataContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { ReservationSection } from './components/ReservationSection';
import { AboutAndGallery } from './components/AboutAndGallery';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { MobileActionBar } from './components/MobileActionBar';
import { AdminPage } from './components/admin/AdminPage';
import { RegisterAdmin } from './components/admin/RegisterAdmin';

function renderPage(path: string) {
  switch (path) {
    case '/menu':
      return <MenuSection />;
    case '/booking':
      return <ReservationSection />;
    case '/contacts':
      return <ContactsSection />;
    default:
      return (
        <>
          <HeroSection />
          <AboutAndGallery />
        </>
      );
  }
}

function AppShell() {
  const { t } = useLocale();
  const { path } = useRoute();

  if (path === '/admin') {
    return (
      <div className="min-h-screen bg-[#FAF7F2] text-[#1F2421]">
        <AdminPage />
      </div>
    );
  }

  if (path === '/admin/register') {
    return (
      <div className="min-h-screen bg-[#FAF7F2] text-[#1F2421]">
        <RegisterAdmin />
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF7F2] text-[#1F2421]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#1F2421] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.skipToContent}
      </a>
      <Header />
      <main id="main-content">{renderPage(path)}</main>
      <Footer />
      <MobileActionBar />
      <CartDrawer />
    </div>
  );
}

export function App() {
  return (
    <LocaleProvider>
      <RouteProvider>
        <ToastProvider>
          <SiteDataProvider>
            <ReservationProvider>
              <TakeawayProvider>
                <CartProvider>
                  <AppShell />
                </CartProvider>
              </TakeawayProvider>
            </ReservationProvider>
          </SiteDataProvider>
        </ToastProvider>
      </RouteProvider>
    </LocaleProvider>
  );
}

export default App;
