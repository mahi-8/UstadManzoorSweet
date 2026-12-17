import { CheckCircle2 } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OwnerSetupModal } from './components/OwnerSetupModal';
import { PhotoStrategyModal } from './components/PhotoStrategyModal';
import { StoreProvider, useStore } from './context/StoreContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { OrderPage } from './pages/OrderPage';
import { ProductsPage } from './pages/ProductsPage';

function StorefrontShell() {
  const { activePage, toastMessage } = useStore();

  return (
    <div className="flex min-h-screen flex-col bg-[#faf6f0] text-[#24150f]">
      <Header />

      <main className="flex-1">
        {activePage === 'home' && <HomePage />}
        {activePage === 'products' && <ProductsPage />}
        {activePage === 'about' && <AboutPage />}
        {activePage === 'contact' && <ContactPage />}
        {activePage === 'order' && <OrderPage />}
      </main>

      <Footer />
      <CartDrawer />
      <OwnerSetupModal />
      <PhotoStrategyModal />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-[#d6a95c]/40 bg-[#24150f] px-4 py-3 text-xs font-medium text-[#faf6f0] shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 text-[#d6a95c]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}
