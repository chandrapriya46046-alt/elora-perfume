import { useState } from 'react';
import { SHOP_EDITIONS } from '../data/eloraData';
import { useReveal } from '../hooks/useReveal';
import PerfumeBottleStage from './PerfumeBottleStage';
import productRoseImg from '../assets/product-rose.jpg';
import productOudImg from '../assets/product-oud.jpg';
import productVanillaImg from '../assets/product-vanilla.jpg';
import heroBottleImg from '../assets/hero-bottle.jpg';
import './ShopSection.css';

const fallbackProducts = [
  { id: 1, name: 'ELORA Rose', price: 2999, description: 'Elegant floral fragrance' },
  { id: 2, name: 'ELORA Oud', price: 3999, description: 'Premium luxury fragrance' },
  { id: 3, name: 'ELORA Vanilla', price: 2499, description: 'Warm vanilla fragrance' },
];

function getProductImage(name = '') {
  const lower = name.toLowerCase();
  if (lower.includes('rose')) return productRoseImg;
  if (lower.includes('oud')) return productOudImg;
  if (lower.includes('vanilla')) return productVanillaImg;
  return heroBottleImg;
}

export default function ShopSection({
  onAddToBag,
  products = [],
  productsLoading = false,
  productsError = '',
}) {
  const [selectedId, setSelectedId] = useState('elora-50');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [engraving, setEngraving] = useState('');
  const [ref, isVisible] = useReveal(0.12);

  const displayProducts =
    Array.isArray(products) && products.length > 0
      ? products
      : fallbackProducts;

  const selectedEdition =
    SHOP_EDITIONS.find((item) => item.id === selectedId) ||
    SHOP_EDITIONS[0];

  const selectedProduct = displayProducts.find(
    (product) => String(product.id) === String(selectedProductId)
  );

  const getPrice = (product, edition) => {
    if (!product) return edition.price;

    const basePrice = Number(product.price);

    if (edition.id === 'elora-100') {
      return basePrice * 2;
    }

    if (edition.id === 'elora-coffret') {
      return 5999;
    }

    return basePrice;
  };

  const currentPrice = getPrice(selectedProduct, selectedEdition);

  const handleAcquire = () => {
    if (!selectedProduct) {
      alert('Please select a fragrance first.');
      return;
    }

    onAddToBag({
      edition: {
        id: `${selectedProduct.id}-${selectedEdition.id}`,
        name: selectedProduct.name,
        volume: selectedEdition.volume,
        price: currentPrice,
        note: selectedProduct.description,
      },
      engraving: engraving.trim(),
    });
  };

  return (
    <section id="shop" className="shop" ref={ref}>
      <div className="container">
        <div className={`shop__header reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">Private Acquisition</span>
          <h2 className="display-title shop__title">
            ELORA Extrait de Parfum
          </h2>
          <p className="shop__subtitle">
            Select your signature fragrance and flacon volume. Bottled to order with
            complimentary presentation.
          </p>
        </div>

        <div className={`shop__grid reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
          {/* Left Stage: Selected Fragrance Visual + Interactive Plaque */}
          <div className="shop__stage">
            {selectedProduct ? (
              <div className="shop__preview-card">
                <div className="shop__preview-img-wrap">
                  <img
                    src={getProductImage(selectedProduct.name)}
                    alt={selectedProduct.name}
                    className="shop__preview-img"
                  />
                  {engraving.trim() && (
                    <span className="shop__engraving-tag">
                      Monogram: {engraving.trim().toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="shop__preview-meta">
                  <span className="shop__preview-vol">{selectedEdition.volume}</span>
                  <h3 className="shop__preview-name">{selectedProduct.name}</h3>
                  <p className="shop__preview-desc">{selectedProduct.description}</p>
                </div>
              </div>
            ) : (
              <div className="shop__stage-bottle">
                <PerfumeBottleStage
                  variant="compact"
                  engraving={
                    engraving.trim()
                      ? `${engraving.trim()} · ${selectedEdition.volume}`
                      : `PARIS · ${selectedEdition.volume}`
                  }
                />
              </div>
            )}

            <p className="shop__stage-note">
              Complimentary white-glove delivery &amp; 2 ml trial vial included to test on skin before unsealing your flacon.
            </p>
          </div>

          {/* Right Configurator: Fragrance Cards, Volume, Engraving & Add to Bag */}
          <div className="shop__config">
            <div className="shop__backend-products">
              <div className="shop__step-head">
                <h3>1. Select Your Fragrance</h3>
                {productsLoading && <span className="shop__status">Loading fragrances…</span>}
                {productsError && !productsLoading && (
                  <span className="shop__status">Showing saved fragrance details</span>
                )}
              </div>

              <div className="shop__product-cards">
                {displayProducts.map((product) => {
                  const isSelected =
                    String(selectedProductId) === String(product.id);

                  return (
                    <button
                      type="button"
                      key={product.id}
                      className={`shop__product-card ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => setSelectedProductId(product.id)}
                    >
                      <div className="shop__product-thumb">
                        <img
                          src={getProductImage(product.name)}
                          alt={product.name}
                        />
                      </div>

                      <div className="shop__product-info">
                        <div className="shop__option-top">
                          <span className="shop__option-vol">
                            {product.name}
                          </span>
                          <span className="shop__option-price">
                            From ₹{Number(product.price).toLocaleString('en-IN')}
                          </span>
                        </div>
                        <p className="shop__option-note">{product.description}</p>
                        {isSelected && (
                          <span className="shop__selected-pill">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                              <path d="M20 6L9 17l-5-5" />
                            </svg>
                            Selected
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="shop__options" role="radiogroup" aria-label="Select Volume">
              <div className="shop__step-head">
                <h3>2. Select Your Volume</h3>
              </div>

              {SHOP_EDITIONS.map((edition) => {
                const isSelected = edition.id === selectedId;

                return (
                  <button
                    key={edition.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`shop__option ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedId(edition.id)}
                  >
                    <div className="shop__option-top">
                      <div>
                        <span className="shop__option-vol">{edition.volume}</span>
                        <span className="shop__option-oz">{edition.flOz}</span>
                      </div>

                      <span className="shop__option-price">
                        {selectedProduct
                          ? `₹${getPrice(selectedProduct, edition).toLocaleString('en-IN')}`
                          : edition.id === 'elora-coffret'
                            ? '₹5,999'
                            : 'Select fragrance'}
                      </span>
                    </div>

                    <p className="shop__option-note">{edition.note}</p>

                    <div className="shop__option-foot">
                      {edition.badge && (
                        <span className="shop__option-badge">{edition.badge}</span>
                      )}
                      {isSelected && (
                        <span className="shop__selected-pill">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Selected
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedProduct && (
              <div className="shop__engraving">
                <div className="shop__engraving-head">
                  <label htmlFor="elora-engraving">
                    Complimentary Monogram Engraving
                  </label>
                  <span>{engraving.length}/10</span>
                </div>

                <input
                  id="elora-engraving"
                  type="text"
                  maxLength={10}
                  value={engraving}
                  onChange={(e) => setEngraving(e.target.value)}
                  placeholder="Initials or date (e.g. A · V)"
                  className="shop__input"
                />
              </div>
            )}

            <div className="shop__checkout">
              <div className="shop__price-block">
                <span className="shop__price-label">Edition Total</span>
                <span className="shop__price-amount">
                  {selectedProduct
                    ? `₹${currentPrice.toLocaleString('en-IN')}`
                    : 'Select fragrance'}
                </span>
              </div>

              <button
                type="button"
                className="btn-gold shop__btn"
                onClick={handleAcquire}
                disabled={!selectedProduct}
              >
                Add to Bag
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
