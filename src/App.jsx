import ResetPassword from './ResetPassword';
import Admin from './Admin';
import { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import FragranceNotes from './components/FragranceNotes';
import ProductDetails from './components/ProductDetails';
import AboutElora from './components/AboutElora';
import ShopSection from './components/ShopSection';
import Footer from './components/Footer';
import AtelierBagDrawer from './components/AtelierBagDrawer';
import CheckoutForm from './components/CheckoutForm';

const BottleShowcase360 = lazy(() => import('./components/BottleShowcase360'));

export default function App() {
  const [bagItems, setBagItems] = useState([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          'https://elora-perfume.onrender.com/api/products'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        const data = await response.json();
        setProducts(data);
      } catch (error) {
        setProductsError('Unable to load products');
      } finally {
        setProductsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToBag = ({ edition, engraving }) => {
    const key = `${edition.id}-${engraving || 'plain'}`;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);

      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item
        );
      }

      return [...prev, { key, edition, engraving, qty: 1 }];
    });

    setIsCheckoutOpen(false);
    setIsBagOpen(true);
  };

  const handleUpdateQty = (key, nextQty) => {
    if (nextQty <= 0) {
      setBagItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }

    setBagItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, qty: nextQty } : item
      )
    );
  };

  const totalCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

  if (
  window.location.pathname === '/reset-password' ||
  window.location.hash.includes('type=recovery')
) {
  return <ResetPassword />;
}

  if (window.location.pathname === '/admin') return <Admin />;
  
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar bagCount={totalCount} onOpenBag={() => setIsBagOpen(true)} />

      <main>
        <Hero />

        <Suspense fallback={null}>
          <BottleShowcase360 />
        </Suspense>

        <Introduction />
        <FragranceNotes />
        <ProductDetails />
        <AboutElora />

        <ShopSection
          onAddToBag={handleAddToBag}
          products={products}
          productsLoading={productsLoading}
          productsError={productsError}
        />
      </main>

      <Footer />

      <AtelierBagDrawer
        isOpen={isBagOpen && !isCheckoutOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClearBag={() => setBagItems([])}
        onCheckout={() => {
          setIsBagOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {isCheckoutOpen && (
        <CheckoutForm
          items={bagItems}
          onClose={() => {
            setIsCheckoutOpen(false);
            setIsBagOpen(true);
          }}
        />
      )}
    </>
  );
}