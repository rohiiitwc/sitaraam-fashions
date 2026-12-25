import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { ToastContainer } from './components/ToastContainer';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { WishlistPage } from './pages/WishlistPage';
import { AboutPage } from './pages/AboutPage';
import { InfoPlaceholderPage } from './pages/InfoPlaceholderPage';

const ScrollToTopAndTitle: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const titleMap: Record<string, string> = {
      '/': "Sitaram Fashions | Men's, Women's, Kids' Clothing & Sarees",
      '/collection/sarees': 'Sarees Collection | Sitaram Fashions',
      '/collection/men': "Men's Fashion | Sitaram Fashions",
      '/collection/women': "Women's Fashion | Sitaram Fashions",
      '/collection/kids': "Kids' Clothing | Sitaram Fashions",
      '/new-arrivals': 'New Arrivals | Sitaram Fashions',
      '/best-sellers': 'Best Sellers | Sitaram Fashions',
      '/about': 'About Us | Sitaram Fashions',
      '/cart': 'Shopping Bag | Sitaram Fashions',
      '/wishlist': 'Wishlist | Sitaram Fashions',
      '/checkout': 'Demonstration Checkout | Sitaram Fashions',
    };
    document.title = titleMap[pathname] || 'Sitaram Fashions | Tradition in Every Thread';
  }, [pathname]);

  return null;
};

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTopAndTitle />
        <div className="flex min-h-screen flex-col bg-[#FFF9F0] text-[#292626] overflow-x-hidden">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/collection/:slug" element={<CollectionPage mode="collection" />} />
              <Route path="/new-arrivals" element={<CollectionPage mode="new-arrivals" />} />
              <Route path="/best-sellers" element={<CollectionPage mode="best-sellers" />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route
                path="/account"
                element={
                  <InfoPlaceholderPage
                    title="Customer Account (Placeholder)"
                    description="Customer sign-in, order history, and saved addresses will be available once Sitaram Fashions connects an authentication and backend service."
                  />
                }
              />
              <Route
                path="/info/contact"
                element={
                  <InfoPlaceholderPage
                    title="Contact Us (Placeholder)"
                    description="This is a placeholder for Sitaram Fashions official customer support phone number, email address, and store location details."
                  />
                }
              />
              <Route
                path="/info/shipping"
                element={
                  <InfoPlaceholderPage
                    title="Shipping Policy (Placeholder)"
                    description="This is a placeholder for Sitaram Fashions shipping timelines, serviceability, and delivery fee details."
                  />
                }
              />
              <Route
                path="/info/returns"
                element={
                  <InfoPlaceholderPage
                    title="Return & Exchange Policy (Placeholder)"
                    description="This is a placeholder for Sitaram Fashions return, exchange, and eligibility guidelines."
                  />
                }
              />
              <Route
                path="/info/privacy"
                element={
                  <InfoPlaceholderPage
                    title="Privacy Policy (Placeholder)"
                    description="This is a placeholder for Sitaram Fashions official privacy and data protection policy."
                  />
                }
              />
              <Route
                path="/info/terms"
                element={
                  <InfoPlaceholderPage
                    title="Terms & Conditions (Placeholder)"
                    description="This is a placeholder for Sitaram Fashions official terms of use and terms of sale."
                  />
                }
              />
              <Route
                path="*"
                element={
                  <InfoPlaceholderPage
                    title="Page Not Found"
                    description="The page you are looking for is not available. Use the navigation above to explore Sitaram Fashions."
                  />
                }
              />
            </Routes>
          </main>
          <Footer />
          <QuickViewModal />
          <ToastContainer />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
